## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] name[10,17] .[17,18] name[18,21] ;[21,22] function[31,39] name[40,41] ([41,42] name[42,43] ,[43,44] name[45,46] )[46,47] {[48,49] var[62,65] name[66,67] =[68,69] name[70,71] _=[72,75] name[76,77] ;[77,78] if[91,93] ([94,95] name[95,96] )[96,97] return[98,104] name[105,106] ;[106,107] name[120,123] ([123,124] name[124,125] )[125,126] ;[126,127] }[136,137] name[146,147] ([147,148] false[148,153] ,[153,154] num[155,156] )[156,157] ;[157,158] name[167,168] ([168,169] true[169,173] ,[173,174] num[175,176] )[176,177] ;[177,178] end=179
```

## parses: tree

```
Program[0,179] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,7] name="log"
      init: MemberExpression[10,21]
        object: Identifier[10,17] name="console"
        property: Identifier[18,21] name="log"
  body[1]: FunctionDeclaration[31,137]
    id: Identifier[40,41] name="f"
    params[0]: Identifier[42,43] name="b"
    params[1]: Identifier[45,46] name="c"
    body: BlockStatement[48,137]
      body[0]: VariableDeclaration[62,78] kind="var"
        declarations: VariableDeclarator[66,77]
          id: Identifier[66,67] name="a"
          init: AssignmentExpression[70,77] operator="<<="
            left: Identifier[70,71] name="b"
            right: Identifier[76,77] name="c"
      body[1]: IfStatement[91,107]
        test: Identifier[95,96] name="b"
        consequent: ReturnStatement[98,107]
          argument: Identifier[105,106] name="b"
      body[2]: ExpressionStatement[120,127]
        expression: CallExpression[120,126]
          callee: Identifier[120,123] name="log"
          arguments: Identifier[124,125] name="a"
  body[2]: ExpressionStatement[146,158]
    expression: CallExpression[146,157]
      callee: Identifier[146,147] name="f"
      arguments[0]: Literal[148,153] value=false raw="false"
      arguments[1]: Literal[155,156] value=1 raw="1"
  body[3]: ExpressionStatement[167,178]
    expression: CallExpression[167,177]
      callee: Identifier[167,168] name="f"
      arguments[0]: Literal[169,173] value=true raw="true"
      arguments[1]: Literal[175,176] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var log = console.log;
function f(b, c) {
  var a = b <<= c;
  if (b) return b;
  log(a);
}
f(false, 1);
f(true, 2);
```

## prints {"mode":"minify"}: code

```
var log=console.log;function f(b,c){var a=b<<=c;if(b)return b;log(a)}f(false,1);f(true,2);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
var log=console.log;function f(f,o){var l=f<<=o;if(f)return f;log(l)}f(!1,1),f(!0,2);
```

## prints {"mode":"copy"}: code

```
var log = console.log;
        function f(b, c) {
            var a = b <<= c;
            if (b) return b;
            log(a);
        }
        f(false, 1);
        f(true, 2);

```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var log=console.log;function f(b,c){var a=b<<=c;if(b)return b;log(a)}f(!1,1),f(!0,2);
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":true}: code

```
var log=console.log;function f(f,o){var a=f<<=o;if(f)return f;log(a)}f(!1,1),f(!0,2);
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
var f=console.log;function o(o,a){var l=o<<=a;if(o)return o;f(l)}o(!1,1),o(!0,2);
```
