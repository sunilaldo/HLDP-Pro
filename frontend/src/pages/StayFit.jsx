import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../AuthContext';

const StayFit = () => {
    const history = useHistory();
    const { user } = useAuth();

    // Redirect to login if not authenticated
    useEffect(() => {
        if (!user) {
            history.push('/login');
        }
    }, [user, history]);
    const [formData, setFormData] = useState({
        age: '',
        gender: 'Male',
        height: '',
        weight: '',
        activityLevel: 'Sedentary',
        goal: 'Maintain Weight'
    });

    const [result, setResult] = useState(null);

    const activityMultipliers = {
        'Sedentary': 1.2,
        'Lightly Active': 1.375,
        'Moderately Active': 1.55,
        'Very Active': 1.725
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const calculateHealth = (e) => {
        e.preventDefault();
        const { age, gender, height, weight, activityLevel, goal } = formData;
        
        const h = parseFloat(height);
        const w = parseFloat(weight);
        const a = parseInt(age);

        if (!h || !w || !a) return;

        // 1. BMI Calculation
        const bmi = w / ((h / 100) * (h / 100));
        let bmiCategory = '';
        let bmiColor = '';

        if (bmi < 18.5) {
            bmiCategory = 'Underweight';
            bmiColor = 'text-blue-500 bg-blue-50';
        } else if (bmi < 25) {
            bmiCategory = 'Normal Weight';
            bmiColor = 'text-brand-500 bg-brand-50';
        } else if (bmi < 30) {
            bmiCategory = 'Overweight';
            bmiColor = 'text-yellow-600 bg-yellow-50';
        } else {
            bmiCategory = 'Obese';
            bmiColor = 'text-red-500 bg-red-50';
        }

        // 2. BMR Calculation (Mifflin-St Jeor)
        let bmr = 0;
        if (gender === 'Male') {
            bmr = 10 * w + 6.25 * h - 5 * a + 5;
        } else {
            bmr = 10 * w + 6.25 * h - 5 * a - 161;
        }

        // 3. Maintenance Calories
        const maintenanceCalories = bmr * activityMultipliers[activityLevel];

        // 4. Goal Adjustment
        let targetCalories = maintenanceCalories;
        if (goal === 'Weight Loss') targetCalories -= 500;
        if (goal === 'Weight Gain') targetCalories += 500;

        // 5. Nutritional Breakdown
        const protein = 1.6 * w;
        const fat = (targetCalories * 0.25) / 9;
        const carbs = (targetCalories - (protein * 4) - (fat * 9)) / 4;

        setResult({
            bmi: bmi.toFixed(1),
            bmiCategory,
            bmiColor,
            calories: Math.round(targetCalories),
            protein: Math.round(protein),
            fat: Math.round(fat),
            carbs: Math.round(carbs),
            goalText: goal === 'Maintain Weight' ? 'maintain your weight' : goal.toLowerCase()
        });
    };

    return (
        <div className="bg-[#f5f7f4] min-h-screen pb-20">
            {/* Header Section */}
            <div className="bg-brand-500 text-white pt-[60px] pb-[80px] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-900 rounded-full blur-3xl"></div>
                </div>
                
                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <h1 className="text-[40px] md:text-[48px] font-bold mb-4 tracking-tight animate-fade-in">
                        Stay Fit – Know Your Health & Nutrition Needs
                    </h1>
                    <p className="text-[18px] text-white/80 max-w-[700px] mx-auto font-bold mb-6 animate-fade-in leading-relaxed">
                        Enter your body details to calculate your BMI, daily calorie requirement, and recommended nutrition intake to stay healthy.
                    </p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 -mt-10 relative z-30">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* User Input Form */}
                    <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl">
                        <h2 className="text-2xl font-black text-gray-900 mb-6 flex items-center">
                            <span className="w-8 h-8 rounded-lg bg-brand-500 text-white flex items-center justify-center mr-3 text-sm">1</span>
                            Body Details
                        </h2>
                        <form onSubmit={calculateHealth} className="space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Age</label>
                                    <input
                                        type="number"
                                        name="age"
                                        required
                                        value={formData.age}
                                        onChange={handleInputChange}
                                        placeholder="e.g. 25"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Gender</label>
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium appearance-none"
                                    >
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Height (cm)</label>
                                    <input
                                        type="number"
                                        name="height"
                                        required
                                        value={formData.height}
                                        onChange={handleInputChange}
                                        placeholder="e.g. 175"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Weight (kg)</label>
                                    <input
                                        type="number"
                                        name="weight"
                                        required
                                        value={formData.weight}
                                        onChange={handleInputChange}
                                        placeholder="e.g. 70"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Activity Level</label>
                                <select
                                    name="activityLevel"
                                    value={formData.activityLevel}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium appearance-none"
                                >
                                    <option value="Sedentary">Sedentary (little/no exercise)</option>
                                    <option value="Lightly Active">Lightly Active (1-3 days/week)</option>
                                    <option value="Moderately Active">Moderately Active (3-5 days/week)</option>
                                    <option value="Very Active">Very Active (6-7 days/week)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Fitness Goal</label>
                                <select
                                    name="goal"
                                    value={formData.goal}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all font-medium appearance-none"
                                >
                                    <option value="Maintain Weight">Maintain Weight</option>
                                    <option value="Weight Loss">Weight Loss</option>
                                    <option value="Weight Gain">Weight Gain</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-brand-500 text-white rounded-2xl font-black text-lg hover:bg-brand-600 shadow-lg shadow-brand-500/20 active:scale-[0.98] transition-all mt-4"
                            >
                                Calculate Requirements
                            </button>
                        </form>
                    </div>

                    {/* Results Section */}
                    {result ? (
                        <div className="space-y-6 animate-fade-in">
                            {/* BMI Card */}
                            <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl overflow-hidden relative">
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-tight">BMI Analysis</h2>
                                <div className="flex items-center space-x-6">
                                    <div className="flex-shrink-0">
                                        <div className="w-24 h-24 rounded-full border-[6px] border-brand-100 flex items-center justify-center bg-brand-50">
                                            <span className="text-3xl font-black text-brand-600">{result.bmi}</span>
                                        </div>
                                    </div>
                                    <div>
                                        <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-2 ${result.bmiColor}`}>
                                            {result.bmiCategory}
                                        </div>
                                        <p className="text-gray-500 text-sm leading-relaxed">
                                            Your BMI score indicates you are in the <strong className="text-gray-900">{result.bmiCategory.toLowerCase()}</strong> category.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Nutrition Card */}
                            <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl">
                                <h2 className="text-2xl font-black text-gray-900 mb-6 uppercase tracking-tight">Daily Requirements</h2>
                                <div className="bg-gray-50 rounded-2xl p-6 mb-6 text-center border border-gray-100">
                                    <div className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-widest">Target Calories</div>
                                    <div className="text-5xl font-black text-brand-600">{result.calories} <span className="text-lg text-gray-400">kcal</span></div>
                                </div>
                                
                                <div className="grid grid-cols-3 gap-3">
                                    <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
                                        <div className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-1">Protein</div>
                                        <div className="text-xl font-bold text-gray-900">{result.protein}g</div>
                                    </div>
                                    <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
                                        <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Carbs</div>
                                        <div className="text-xl font-bold text-gray-900">{result.carbs}g</div>
                                    </div>
                                    <div className="bg-white p-4 rounded-2xl border border-gray-100 text-center shadow-sm">
                                        <div className="text-[10px] font-black text-yellow-500 uppercase tracking-widest mb-1">Fat</div>
                                        <div className="text-xl font-bold text-gray-900">{result.fat}g</div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-8 border-t border-dashed border-gray-200">
                                    <p className="text-gray-600 text-center text-sm italic mb-6">
                                        "You should consume approximately {result.calories} calories daily to {result.goalText}."
                                    </p>
                                    <button 
                                        onClick={() => history.push('/')}
                                        className="w-full py-3.5 bg-gray-900 text-white rounded-2xl font-black text-sm hover:bg-gray-800 transition-all flex items-center justify-center space-x-2"
                                    >
                                        <span>Recommended Healthy Foods</span>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center text-center p-8 bg-white/50 rounded-[2rem] border-2 border-dashed border-gray-200">
                            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-gray-400">Detailed Report Pending</h3>
                            <p className="text-gray-400 text-sm max-w-[250px] mt-2">
                                Fill in your body details to generate your personalized health and nutrition report.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StayFit;
