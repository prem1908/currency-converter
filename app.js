 var app = angular.module('myApp' , [] );
        app.controller('myCtrl'  , function($scope){
            $scope.rate = {
                USD: 1.0,
                EUR: 0.92,
                GBP: 0.78,
                INR: 83.50
            };

            $scope.firstCurrency = "";
            $scope.secondCurrency = "";
            $scope.amount = null;
            $scope.convertedAmount = 0;
            $scope.exchangeRateText = "No conversion made yet";

            $scope.convertCurrency = function() {
                if (!$scope.firstCurrency || !$scope.secondCurrency || !$scope.amount) {
                    $scope.exchangeRateText = "Please fill all fields";
                    return;
                }

                var amountInUSD = $scope.amount / $scope.rate[$scope.firstCurrency];
                var finalAmount = amountInUSD * $scope.rate[$scope.secondCurrency];
                
                $scope.convertedAmount = finalAmount;

                var directRate = $scope.rate[$scope.secondCurrency] / $scope.rate[$scope.firstCurrency];
                $scope.exchangeRateText = "1 " + $scope.firstCurrency + " = " + directRate.toFixed(4) + " " + $scope.secondCurrency;
            };
        });