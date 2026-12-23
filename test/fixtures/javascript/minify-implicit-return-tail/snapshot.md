## tokenizes: tokens

```
function[9,17] name[18,19] ([19,20] name[20,29] )[29,30] {[31,32] if[45,47] ([48,49] name[49,50] )[50,51] return[68,74] name[75,76] ;[76,77] if[90,92] ([93,94] name[94,95] )[95,96] return[113,119] name[120,121] ;[121,122] }[131,132] function[141,149] name[150,151] ([151,152] name[152,161] )[161,162] {[163,164] if[177,179] ([180,181] name[181,182] )[182,183] return[200,206] name[207,208] ;[208,209] if[222,224] ([225,226] name[226,227] )[227,228] return[245,251] name[252,253] ;[253,254] name[267,268] ([268,269] )[269,270] ;[270,271] }[280,281] end=286
```

## parses: tree

```
Program[0,286] sourceType="module"
  body[0]: FunctionDeclaration[9,132]
    id: Identifier[18,19] name="f"
    params: Identifier[20,29] name="undefined"
    body: BlockStatement[31,132]
      body[0]: IfStatement[45,77]
        test: Identifier[49,50] name="a"
        consequent: ReturnStatement[68,77]
          argument: Identifier[75,76] name="b"
      body[1]: IfStatement[90,122]
        test: Identifier[94,95] name="c"
        consequent: ReturnStatement[113,122]
          argument: Identifier[120,121] name="d"
  body[1]: FunctionDeclaration[141,281]
    id: Identifier[150,151] name="g"
    params: Identifier[152,161] name="undefined"
    body: BlockStatement[163,281]
      body[0]: IfStatement[177,209]
        test: Identifier[181,182] name="a"
        consequent: ReturnStatement[200,209]
          argument: Identifier[207,208] name="b"
      body[1]: IfStatement[222,254]
        test: Identifier[226,227] name="c"
        consequent: ReturnStatement[245,254]
          argument: Identifier[252,253] name="d"
      body[2]: ExpressionStatement[267,271]
        expression: CallExpression[267,270]
          callee: Identifier[267,268] name="e"
```

## prints {"mode":"beautify"}: code

```
function f(undefined) {
  if (a) return b;
  if (c) return d;
}
function g(undefined) {
  if (a) return b;
  if (c) return d;
  e();
}
```

## prints {"mode":"minify"}: code

```
function f(undefined){if(a)return b;if(c)return d}function g(undefined){if(a)return b;if(c)return d;e()}
```

## prints {"compress":{"defaults":false,"conditionals":true,"if_return":true,"sequences":true,"side_effects":true,"unsafe_undefined":true},"mangle":false,"mode":"minify"}: code

```
function f(undefined){return a?b:c?d:void 0}function g(undefined){return a?b:c?d:void e()}
```

## prints {"mode":"copy"}: code

```

        function f(undefined) {
            if (a)
                return b;
            if (c)
                return d;
        }
        function g(undefined) {
            if (a)
                return b;
            if (c)
                return d;
            e();
        }
    
```

## prints {"mode":"minify","compress":{"defaults":false,"if_return":true},"mangle":false}: code

```
function f(undefined){if(a)return b;if(c)return d}function g(undefined){if(a)return b;if(c)return d;e()}
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true},"mangle":false}: code

```
function f(undefined){if(a)return b;if(c)return d}function g(undefined){if(a)return b;if(c)return d;e()}
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":false,"if_return":true},"mangle":false}: code

```
function f(undefined){if(a)return b;if(c)return d}function g(undefined){if(a)return b;if(c)return d;e()}
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"if_return":false},"mangle":false}: code

```
function f(undefined){if(a)return b;if(c)return d}function g(undefined){if(a)return b;if(c)return d;e()}
```
