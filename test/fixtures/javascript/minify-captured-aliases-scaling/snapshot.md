## tokenizes: tokens

```
length 1155, sha256 437915877b479aa6
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[17,25] name[26,33] ([33,34] )[34,35] {[36,37] return[38,44] num[45,46] ;[46,47] }[48,49] const[50,55] name[56,66] =[67,68] name[69,76] ;[76,77]
…
2] ([332,333] )[333,334] ,[334,335] name[335,345] ([345,346] )[346,347] )[347,348] ;[348,349] }[350,351] ;[351,352] }[354,355] )[355,356] ([356,357] )[357,358] ([358,359] )[359,360] ;[360,361] end=361
```

## parses: tree

```
length 3118, sha256 8787c1bcd663f916
Program[0,361] sourceType="module"
  body: ExpressionStatement[0,361]
    expression: CallExpression[0,360]
      callee: CallExpression[0,358]
        callee: FunctionExpression[1,355]
          body
…

                        callee: Identifier[322,332] name="component2"
                      arguments[3]: CallExpression[335,347]
                        callee: Identifier[335,345] name="component3"
```

## prints {"mode":"beautify"}: code

```
length 451, sha256 4819c05debdabcbc
(
  function () {
    function render0() {
      return 0;
    }
    const component0 = render0;
    function render1() {
      return 1;
    }
    const component1 = render1;
    function render2() {
…
r2;
    function render3() {
      return 3;
    }
    const component3 = render3;
    return function () {
      console.log(component0(), component1(), component2(), component3());
    };
  }
)()();
```

## prints {"mode":"minify"}: code

```
(function(){function render0(){return 0}const component0=render0;function render1(){return 1}const component1=render1;function render2(){return 2}const component2=render2;function render3(){return 3}const component3=render3;return function(){console.log(component0(),component1(),component2(),component3())}})()();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(){let n=function(){return 0},e=function(){return 1},o=function(){return 2},r=function(){return 3};return function(){console.log(n(),e(),o(),r())}}()();
```

## prints {"mode":"copy"}: code

```
(function () {
		function render0() { return 0; } const component0 = render0;
function render1() { return 1; } const component1 = render1;
function render2() { return 2; } const component2 = render2;
function render3() { return 3; } const component3 = render3;
		return function () { console.log(component0(),component1(),component2(),component3()); };
	})()();
```
