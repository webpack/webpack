## tokenizes: tokens

```
([0,1] num[1,2] ,[2,3] name[4,8] )[8,9] ([9,10] string[10,32|11,31]="Array.prototype[0]=7" )[32,33] ;[33,34] function[35,43] name[44,48] ([48,49] name[49,54] )[54,55] {[56,57] name[58,65] .[65,66] name[66,69] ([69,70] name[70,75] )[75,76] ;[76,77] }[78,79] name[80,84] ([84,85] [[85,86] ][86,87] [[87,88] num[88,89] ][89,90] )[90,91] ;[91,92] name[93,97] ([97,98] [[98,99] ][99,100] [[100,101] num[101,102] ][102,103] )[103,104] ;[104,105] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: CallExpression[0,33]
      callee: SequenceExpression[1,8]
        expressions[0]: Literal[1,2] value=0 raw="0"
        expressions[1]: Identifier[4,8] name="eval"
      arguments: Literal[10,32] value="Array.prototype[0]=7" raw="\"Array.prototype[0]=7\""
  body[1]: FunctionDeclaration[35,79]
    id: Identifier[44,48] name="take"
    params: Identifier[49,54] name="value"
    body: BlockStatement[56,79]
      body: ExpressionStatement[58,77]
        expression: CallExpression[58,76]
          callee: MemberExpression[58,69]
            object: Identifier[58,65] name="console"
            property: Identifier[66,69] name="log"
          arguments: Identifier[70,75] name="value"
  body[2]: ExpressionStatement[80,92]
    expression: CallExpression[80,91]
      callee: Identifier[80,84] name="take"
      arguments: MemberExpression[85,90] computed
        object: ArrayExpression[85,87]
        property: Literal[88,89] value=0 raw="0"
  body[3]: ExpressionStatement[93,105]
    expression: CallExpression[93,104]
      callee: Identifier[93,97] name="take"
      arguments: MemberExpression[98,103] computed
        object: ArrayExpression[98,100]
        property: Literal[101,102] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
(0, eval)("Array.prototype[0]=7");
function take(value) {
  console.log(value);
}
take([][0]);
take([][0]);
```

## prints {"mode":"minify"}: code

```
(0,eval)("Array.prototype[0]=7");function take(value){console.log(value)}take([][0]);take([][0]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(0,eval)("Array.prototype[0]=7");function take(value){console.log(value)}take([][0]),take([][0]);
```

## prints {"mode":"copy"}: code

```
(0, eval)("Array.prototype[0]=7");
function take(value) { console.log(value); }
take([][0]);
take([][0]);

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
(0,eval)("Array.prototype[0]=7");function take(e){console.log(e)}take([][0]),take([][0]);
```
