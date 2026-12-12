## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] [[12,13] ...[13,16] name[16,19] ([19,20] string[20,25|21,24]="xyz" )[25,26] ,[26,27] name[28,31] ][31,32] ;[32,33] name[38,42] .[42,43] name[43,46] ([46,47] ...[47,50] name[50,53] )[53,54] ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,32]
      id: Identifier[6,9] name="xyz"
      init: ArrayExpression[12,32]
        elements[0]: SpreadElement[13,26]
          argument: CallExpression[16,26]
            callee: Identifier[16,19] name="abc"
            arguments: Literal[20,25] value="xyz" raw="\"xyz\""
        elements[1]: Identifier[28,31] name="cde"
  body[1]: ExpressionStatement[38,55]
    expression: CallExpression[38,54]
      callee: MemberExpression[38,46]
        object: Identifier[38,42] name="Math"
        property: Identifier[43,46] name="max"
      arguments: SpreadElement[47,53]
        argument: Identifier[50,53] name="fgh"
```

## prints {"mode":"beautify"}: code

```
const xyz = [...abc("xyz"), cde];
Math.max(...fgh);
```

## prints {"mode":"minify"}: code

```
const xyz=[...abc("xyz"),cde];Math.max(...fgh);
```

## prints {"mode":"copy"}: code

```
const xyz = [...abc("xyz"), cde];
				Math.max(...fgh);
```
