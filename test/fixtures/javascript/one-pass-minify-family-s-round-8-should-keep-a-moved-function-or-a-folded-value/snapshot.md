## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] ([19,20] )[20,21] =>[21,23] num[23,24] ;[24,25] return[25,31] [[31,32] name[32,33] ][33,34] [[34,35] num[35,36] ][36,37] .[37,38] name[38,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="g"
    body: BlockStatement[12,43]
      body[0]: VariableDeclaration[13,25] kind="var"
        declarations: VariableDeclarator[17,24]
          id: Identifier[17,18] name="m"
          init: ArrowFunctionExpression[19,24] expression
            body: Literal[23,24] value=1 raw="1"
      body[1]: ReturnStatement[25,42]
        argument: MemberExpression[31,42]
          object: MemberExpression[31,37] computed
            object: ArrayExpression[31,34]
              elements: Identifier[32,33] name="m"
            property: Literal[35,36] value=0 raw="0"
          property: Identifier[38,42] name="name"
```

## prints {"mode":"beautify"}: code

```
function g() {
  var m = () => 1;
  return [m][0].name;
}
```

## prints {"mode":"minify"}: code

```
function g(){var m=()=>1;return[m][0].name}
```

## prints {"mode":"copy"}: code

```
function g(){var m=()=>1;return[m][0].name}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function g(){return[()=>1][0].name}
```
