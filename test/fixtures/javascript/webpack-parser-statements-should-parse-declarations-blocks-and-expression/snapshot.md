## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[11,12] ;[12,13] {[14,15] name[16,19] name[20,21] =[22,23] num[24,25] ;[25,26] }[27,28] name[29,30] =[31,32] num[33,34] ;[34,35] for[36,39] ([40,41] var[41,44] name[45,46] =[47,48] num[49,50] ;[50,51] name[52,53] </>/<=/>=[54,55] num[56,57] ;[57,58] name[59,60] ++/--[60,62] )[62,63] {[64,65] }[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
    declarations[1]: VariableDeclarator[11,12]
      id: Identifier[11,12] name="b"
  body[1]: BlockStatement[14,28]
    body: VariableDeclaration[16,26] kind="let"
      declarations: VariableDeclarator[20,25]
        id: Identifier[20,21] name="c"
        init: Literal[24,25] value=2 raw="2"
  body[2]: ExpressionStatement[29,35]
    expression: AssignmentExpression[29,34] operator="="
      left: Identifier[29,30] name="d"
      right: Literal[33,34] value=3 raw="3"
  body[3]: ForStatement[36,66]
    init: VariableDeclaration[41,50] kind="var"
      declarations: VariableDeclarator[45,50]
        id: Identifier[45,46] name="i"
        init: Literal[49,50] value=0 raw="0"
    test: BinaryExpression[52,57] operator="<"
      left: Identifier[52,53] name="i"
      right: Literal[56,57] value=3 raw="3"
    update: UpdateExpression[59,62] operator="++"
      argument: Identifier[59,60] name="i"
    body: BlockStatement[64,66]
```

## prints {"mode":"beautify"}: code

```
var a = 1, b;
{
  let c = 2;
}
d = 3;
for (var i = 0; i < 3; i++) {}
```

## prints {"mode":"minify"}: code

```
var a=1,b;{let c=2}d=3;for(var i=0;i<3;i++){}
```

## prints {"mode":"copy"}: code

```
var a = 1, b; { let c = 2; } d = 3; for (var i = 0; i < 3; i++) {}
```
