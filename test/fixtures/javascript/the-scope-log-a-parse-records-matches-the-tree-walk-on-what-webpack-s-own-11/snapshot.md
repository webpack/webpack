## tokenizes: tokens

```
{[0,1] ;[2,3] name[4,7] name[8,9] ;[9,10] }[11,12] {[13,14] name[15,16] ;[16,17] class[18,23] name[24,25] {[26,27] }[27,28] }[29,30] switch[31,37] ([38,39] name[39,40] )[40,41] {[42,43] case[44,48] num[49,50] :[50,51] ;[52,53] case[54,58] num[59,60] :[60,61] name[62,65] name[66,67] ;[67,68] }[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: BlockStatement[0,12]
    body[0]: EmptyStatement[2,3]
    body[1]: VariableDeclaration[4,10] kind="let"
      declarations: VariableDeclarator[8,9]
        id: Identifier[8,9] name="x"
  body[1]: BlockStatement[13,30]
    body[0]: ExpressionStatement[15,17]
      expression: Identifier[15,16] name="x"
    body[1]: ClassDeclaration[18,28]
      id: Identifier[24,25] name="D"
      body: ClassBody[26,28]
  body[2]: SwitchStatement[31,70]
    discriminant: Identifier[39,40] name="y"
    cases[0]: SwitchCase[44,53]
      test: Literal[49,50] value=1 raw="1"
      consequent: EmptyStatement[52,53]
    cases[1]: SwitchCase[54,68]
      test: Literal[59,60] value=2 raw="2"
      consequent: VariableDeclaration[62,68] kind="let"
        declarations: VariableDeclarator[66,67]
          id: Identifier[66,67] name="z"
```

## prints {"mode":"beautify"}: code

```
{
  let x;
}
{
  x;
  class D {}
}
switch (y) {
  case 1:
    ;
  case 2:
    let z;
}
```

## prints {"mode":"minify"}: code

```
{let x}{x;class D{}}switch(y){case 1:;case 2:let z}
```

## prints {"mode":"copy"}: code

```
{ ; let x; } { x; class D {} } switch (y) { case 1: ; case 2: let z; }
```
