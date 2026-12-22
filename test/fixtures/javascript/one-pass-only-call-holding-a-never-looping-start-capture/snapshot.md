## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] ([12,13] function[13,21] ([22,23] )[23,24] {[25,26] for[28,31] ([32,33] var[33,36] name[37,42] =[43,44] num[45,46] ;[46,47] num[48,49] ;[49,50] )[50,51] ;[51,52] return[54,60] function[61,69] ([70,71] )[71,72] {[73,74] return[77,83] name[84,89] ;[89,90] }[92,93] ;[93,94] }[95,96] )[96,97] ([97,98] )[98,99] ;[99,100] name[101,108] .[108,109] name[109,112] ([112,113] name[113,118] ([118,119] )[119,120] )[120,121] ;[121,122] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body[0]: VariableDeclaration[0,100] kind="var"
    declarations: VariableDeclarator[4,99]
      id: Identifier[4,9] name="later"
      init: CallExpression[12,99]
        callee: FunctionExpression[13,96]
          body: BlockStatement[25,96]
            body[0]: ForStatement[28,52]
              init: VariableDeclaration[33,46] kind="var"
                declarations: VariableDeclarator[37,46]
                  id: Identifier[37,42] name="value"
                  init: Literal[45,46] value=5 raw="5"
              test: Literal[48,49] value=0 raw="0"
              body: EmptyStatement[51,52]
            body[1]: ReturnStatement[54,94]
              argument: FunctionExpression[61,93]
                body: BlockStatement[73,93]
                  body: ReturnStatement[77,90]
                    argument: Identifier[84,89] name="value"
  body[1]: ExpressionStatement[101,122]
    expression: CallExpression[101,121]
      callee: MemberExpression[101,112]
        object: Identifier[101,108] name="console"
        property: Identifier[109,112] name="log"
      arguments: CallExpression[113,120]
        callee: Identifier[113,118] name="later"
```

## prints {"mode":"beautify"}: code

```
var later =
  function () {
    for (var value = 5; 0;) ;
    return function () {
      return value;
    };
  }();
console.log(later());
```

## prints {"mode":"minify"}: code

```
var later=function(){for(var value=5;0;);return function(){return value}}();console.log(later());
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{}}: code

```
var later=function(){var value=5;return function(){return value}}();console.log(later());
```

## prints {"mode":"minify","sourceType":"script","mangle":true,"compress":{}}: code

```
var later=function(){var r=5;return function(){return r}}();console.log(later());
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{}}: code

```
var later=function(){var value=5;return function(){return value}}();console.log(later());
```

## prints {"mode":"minify","sourceType":"module","mangle":true,"compress":{}}: code

```
var r=function(){var r=5;return function(){return r}}();console.log(r());
```

## prints {"mode":"copy"}: code

```
var later = (function () {
	for (var value = 5; 0;);
	return function () {
		return value;
	};
})();
console.log(later());

```
