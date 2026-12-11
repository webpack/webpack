## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] ,[5,6] name[7,8] ,[8,9] string[10,13|11,12]="b" ][13,14] ;[14,15] name[16,21] ([22,23] )[23,24] =>[25,27] {[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,14]
        elements[0]: null
        elements[1]: Identifier[7,8] name="a"
        elements[2]: Literal[10,13] value="b" raw="'b'"
  body[1]: ExpressionStatement[16,30]
    expression: ArrowFunctionExpression[16,30] async
      body: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
x = [, a, "b"];
async () => {};
```

## prints {"mode":"minify"}: code

```
x=[,a,"b"];async()=>{};
```

## prints {"mode":"copy"}: code

```
x = [, a, 'b']; async () => {}
```
