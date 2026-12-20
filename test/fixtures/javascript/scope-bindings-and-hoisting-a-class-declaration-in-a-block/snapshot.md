## tokenizes: tokens

```
{[0,1] class[2,7] name[8,9] {[10,11] }[11,12] var[13,16] name[17,18] ;[18,19] }[20,21] name[22,23] ;[23,24] name[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: BlockStatement[0,21]
    body[0]: ClassDeclaration[2,12]
      id: Identifier[8,9] name="C"
      body: ClassBody[10,12]
    body[1]: VariableDeclaration[13,19] kind="var"
      declarations: VariableDeclarator[17,18]
        id: Identifier[17,18] name="v"
  body[1]: ExpressionStatement[22,24]
    expression: Identifier[22,23] name="v"
  body[2]: ExpressionStatement[25,27]
    expression: Identifier[25,26] name="C"
```

## prints {"mode":"beautify"}: code

```
{
  class C {}
  var v;
}
v;
C;
```

## prints {"mode":"minify"}: code

```
{class C{}var v}v;C;
```

## prints {"mode":"copy"}: code

```
{ class C {} var v; } v; C;
```
