## tokenizes: tokens

```
export[0,6] default[7,14] name[15,19] </>/<=/>=[20,21] !/~[21,22] ++/--[22,24] name[25,26] string[27,30|28,29]="x" ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,26]
    declaration: BinaryExpression[15,26] operator="<"
      left: Identifier[15,19] name="from"
      right: UnaryExpression[21,26] prefix operator="!"
        argument: UpdateExpression[22,26] prefix operator="--"
          argument: Identifier[25,26] name="c"
  body[1]: ExpressionStatement[27,31]
    expression: Literal[27,30] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
export default from < !--c;
"x";
```

## prints {"mode":"minify"}: code

```
export default from< !--c;"x";
```

## prints {"mode":"copy"}: code

```
export default from <!-- c
"x";

```
