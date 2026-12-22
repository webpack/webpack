## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] ([15,16] function[16,24] ([25,26] name[26,30] =[31,32] ([33,34] )[34,35] =>[36,38] name[39,44] )[44,45] {[46,47] for[49,52] ([53,54] var[54,57] name[58,63] =[64,65] num[66,67] ;[67,68] num[69,70] ;[70,71] )[71,72] ;[72,73] name[75,82] .[82,83] name[83,86] ([86,87] name[87,91] ([91,92] )[92,93] ,[93,94] name[95,100] )[100,101] ;[101,102] }[103,104] )[104,105] ([105,106] )[106,107] ;[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="value"
      init: Literal[12,13] value=7 raw="7"
  body[1]: ExpressionStatement[15,108]
    expression: CallExpression[15,107]
      callee: FunctionExpression[16,104]
        params: AssignmentPattern[26,44]
          left: Identifier[26,30] name="read"
          right: ArrowFunctionExpression[33,44] expression
            body: Identifier[39,44] name="value"
        body: BlockStatement[46,104]
          body[0]: ForStatement[49,73]
            init: VariableDeclaration[54,67] kind="var"
              declarations: VariableDeclarator[58,67]
                id: Identifier[58,63] name="value"
                init: Literal[66,67] value=5 raw="5"
            test: Literal[69,70] value=0 raw="0"
            body: EmptyStatement[72,73]
          body[1]: ExpressionStatement[75,102]
            expression: CallExpression[75,101]
              callee: MemberExpression[75,86]
                object: Identifier[75,82] name="console"
                property: Identifier[83,86] name="log"
              arguments[0]: CallExpression[87,93]
                callee: Identifier[87,91] name="read"
              arguments[1]: Identifier[95,100] name="value"
```

## prints {"mode":"beautify"}: code

```
var value = 7;
(
  function (read = () => value) {
    for (var value = 5; 0;) ;
    console.log(read(), value);
  }
)();
```

## prints {"mode":"minify"}: code

```
var value=7;(function(read=()=>value){for(var value=5;0;);console.log(read(),value)})();
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{}}: code

```
var value=7;!function(read=()=>value){var value=5;console.log(read(),value)}();
```

## prints {"mode":"minify","sourceType":"script","mangle":true,"compress":{}}: code

```
var value=7;!function(a=()=>value){var e=5;console.log(a(),e)}();
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{}}: code

```
!function(read=()=>7){var value=5;console.log(read(),value)}();
```

## prints {"mode":"minify","sourceType":"module","mangle":true,"compress":{}}: code

```
!function(a=()=>7){var e=5;console.log(a(),e)}();
```

## prints {"mode":"copy"}: code

```
var value = 7;
(function (read = () => value) {
	for (var value = 5; 0;);
	console.log(read(), value);
})();

```
