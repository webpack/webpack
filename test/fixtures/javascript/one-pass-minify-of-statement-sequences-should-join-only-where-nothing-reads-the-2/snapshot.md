## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] num[20,21] )[21,22] {[22,23] case[23,27] num[28,29] :[29,30] string[30,36|31,35]="use " +/-[36,37] string[37,45|38,44]="strict" }[45,46] return[46,52] this[53,57] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,58]
      body[0]: SwitchStatement[13,46]
        discriminant: Literal[20,21] value=1 raw="1"
        cases: SwitchCase[23,45]
          test: Literal[28,29] value=1 raw="1"
          consequent: ExpressionStatement[30,45]
            expression: BinaryExpression[30,45] operator="+"
              left: Literal[30,36] value="use " raw="\"use \""
              right: Literal[37,45] value="strict" raw="\"strict\""
      body[1]: ReturnStatement[46,57]
        argument: ThisExpression[53,57]
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (1) {
    case 1:
      "use " + "strict";
  }
  return this;
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(1){case 1:"use "+"strict"}return this}
```

## prints {"mode":"minify","compress":{"toplevel":false,"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){;"use strict";return this}
```

## prints {"mode":"copy"}: code

```
function f(){switch(1){case 1:"use "+"strict"}return this}
```
