## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] num[16,17] )[17,18] {[18,19] string[19,25|20,24]="use " +/-[25,26] string[26,34|27,33]="strict" }[34,35] return[35,41] this[42,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,47]
      body[0]: IfStatement[13,35]
        test: Literal[16,17] value=1 raw="1"
        consequent: BlockStatement[18,35]
          body: ExpressionStatement[19,34]
            expression: BinaryExpression[19,34] operator="+"
              left: Literal[19,25] value="use " raw="\"use \""
              right: Literal[26,34] value="strict" raw="\"strict\""
      body[1]: ReturnStatement[35,46]
        argument: ThisExpression[42,46]
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (1) {
    "use " + "strict";
  }
  return this;
}
```

## prints {"mode":"minify"}: code

```
function f(){if(1){"use "+"strict"}return this}
```

## prints {"mode":"minify","compress":{"toplevel":false,"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(){;"use strict";return this}
```

## prints {"mode":"copy"}: code

```
function f(){if(1){"use "+"strict"}return this}
```
