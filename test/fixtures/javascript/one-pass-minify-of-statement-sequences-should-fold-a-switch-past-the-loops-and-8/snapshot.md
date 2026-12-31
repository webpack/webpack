## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] num[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] string[30,42|31,41]="use strict" }[42,43] return[43,49] this[50,54] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,55]
      body[0]: SwitchStatement[13,43]
        discriminant: Literal[20,21] value=1 raw="1"
        cases: SwitchCase[23,42]
          test: Literal[28,29] value=1 raw="1"
          consequent: ExpressionStatement[30,42]
            expression: Literal[30,42] value="use strict" raw="\"use strict\""
      body[1]: ReturnStatement[43,54]
        argument: ThisExpression[50,54]
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (1) {
    case 1:
      "use strict";
  }
  return this;
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(1){case 1:"use strict"}return this}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return this}
```

## prints {"mode":"copy"}: code

```
function f(){switch(1){case 1:"use strict"}return this}
```
