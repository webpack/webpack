## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] num[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] string[30,36|31,35]="use " +/-[36,37] string[37,45|38,44]="strict" ;[45,46] name[46,47] ([47,48] )[48,49] }[49,50] return[50,56] this[57,61] }[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: FunctionDeclaration[0,62]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,62]
      body[0]: SwitchStatement[13,50]
        discriminant: Literal[20,21] value=1 raw="1"
        cases: SwitchCase[23,49]
          test: Literal[28,29] value=1 raw="1"
          consequent[0]: ExpressionStatement[30,46]
            expression: BinaryExpression[30,45] operator="+"
              left: Literal[30,36] value="use " raw="\"use \""
              right: Literal[37,45] value="strict" raw="\"strict\""
          consequent[1]: ExpressionStatement[46,49]
            expression: CallExpression[46,49]
              callee: Identifier[46,47] name="g"
      body[1]: ReturnStatement[50,61]
        argument: ThisExpression[57,61]
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (1) {
    case 1:
      "use " + "strict";
      g();
  }
  return this;
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(1){case 1:"use "+"strict";g()}return this}
```

## prints {"mode":"minify","compress":{"toplevel":false,"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){;"use strict";return g(),this}
```

## prints {"mode":"copy"}: code

```
function f(){switch(1){case 1:"use "+"strict";g()}return this}
```
