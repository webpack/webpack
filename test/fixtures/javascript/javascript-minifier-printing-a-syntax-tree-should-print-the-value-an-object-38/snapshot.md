## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] [[23,24] false[24,29] ][29,30] [[30,31] num[31,32] ][32,33] [[33,34] string[34,37|35,36]="y" ][37,38] ][38,39] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="g"
    body: BlockStatement[15,40]
      body: ReturnStatement[16,39]
        argument: ArrayExpression[22,39]
          elements: MemberExpression[23,38] computed
            object: MemberExpression[23,33] computed
              object: ArrayExpression[23,30]
                elements: Literal[24,29] value=false raw="false"
              property: Literal[31,32] value=0 raw="0"
            property: Literal[34,37] value="y" raw="\"y\""
```

## prints {"mode":"beautify"}: code

```
function f(x, g) {
  return [[false][0]["y"]];
}
```

## prints {"mode":"minify"}: code

```
function f(x,g){return[[false][0]["y"]]}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,g){return[(!1).y]}
```

## prints {"mode":"copy"}: code

```
function f(x,g){return[[false][0]["y"]]}
```
