## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,21] +/-[21,22] num[22,23] ;[23,24] return[24,30] string[30,33|31,32]="x" +/-[33,34] name[34,35] +/-[35,36] string[36,39|37,38]="y" }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,40]
      body[0]: VariableDeclaration[14,24] kind="var"
        declarations: VariableDeclarator[18,23]
          id: Identifier[18,19] name="b"
          init: BinaryExpression[20,23] operator="+"
            left: Identifier[20,21] name="a"
            right: Literal[22,23] value=1 raw="1"
      body[1]: ReturnStatement[24,39]
        argument: BinaryExpression[30,39] operator="+"
          left: BinaryExpression[30,35] operator="+"
            left: Literal[30,33] value="x" raw="\"x\""
            right: Identifier[34,35] name="b"
          right: Literal[36,39] value="y" raw="\"y\""
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = a + 1;
  return "x" + b + "y";
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=a+1;return"x"+b+"y"}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){return"x"+(a+1)+"y"}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=a+1;return"x"+b+"y"}
```
