## blanks: code

```
{ ;                 
(1) }
if (condition) {}
;                 
(2)
function f() { let x
;                 
(3) }

```

## tokenizes: tokens

```
{[0,1] ;[2,3] ([21,22] num[22,23] )[23,24] }[25,26] if[27,29] ([30,31] name[31,40] )[40,41] {[42,43] }[43,44] ;[45,46] ([64,65] num[65,66] )[66,67] function[68,76] name[77,78] ([78,79] )[79,80] {[81,82] name[83,86] name[87,88] ;[89,90] ([108,109] num[109,110] )[110,111] }[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: BlockStatement[0,26]
    body: ExpressionStatement[21,24]
      expression: Literal[22,23] value=1 raw="1"
  body[1]: IfStatement[27,44]
    test: Identifier[31,40] name="condition"
    consequent: BlockStatement[42,44]
  body[2]: ExpressionStatement[64,67]
    expression: Literal[65,66] value=2 raw="2"
  body[3]: FunctionDeclaration[68,113]
    id: Identifier[77,78] name="f"
    body: BlockStatement[81,113]
      body[0]: VariableDeclaration[83,88] kind="let"
        declarations: VariableDeclarator[87,88]
          id: Identifier[87,88] name="x"
      body[1]: ExpressionStatement[108,111]
        expression: Literal[109,110] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
{
  1;
}
if (condition) {}
2;
function f() {
  let x;
  3;
}
```

## prints {"mode":"minify"}: code

```
{1}if(condition){}2;function f(){let x;3}
```

## prints {"mode":"copy"}: code

```
{ ;                 
(1) }
if (condition) {}
;                 
(2)
function f() { let x
;                 
(3) }

```

## writes TypeScript's nodes: tree

```
Program[0,114] sourceType="module"
  body[0]: BlockStatement[0,26]
    body[0]: TSInterfaceDeclaration[2,20]
      id: Identifier[12,17] name="Shape"
      body: TSInterfaceBody[18,20]
    body[1]: ExpressionStatement[21,24]
      expression: Literal[22,23] value=1 raw="1"
  body[1]: IfStatement[27,44]
    test: Identifier[31,40] name="condition"
    consequent: BlockStatement[42,44]
  body[2]: TSInterfaceDeclaration[45,63]
    id: Identifier[55,60] name="Other"
    body: TSInterfaceBody[61,63]
  body[3]: ExpressionStatement[64,67]
    expression: Literal[65,66] value=2 raw="2"
  body[4]: FunctionDeclaration[68,113]
    id: Identifier[77,78] name="f"
    body: BlockStatement[81,113]
      body[0]: VariableDeclaration[83,88] kind="let"
        declarations: VariableDeclarator[87,88]
          id: Identifier[87,88] name="x"
      body[1]: TSInterfaceDeclaration[89,107]
        id: Identifier[99,104] name="Inner"
        body: TSInterfaceBody[105,107]
      body[2]: ExpressionStatement[108,111]
        expression: Literal[109,110] value=3 raw="3"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
{
  interface Shape {}
  1;
}
if (condition) {}
interface Other {}
2;
function f() {
  let x;
  interface Inner {}
  3;
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
{interface Shape{}1}if(condition){}interface Other{}2;function f(){let x;interface Inner{}3}
```
