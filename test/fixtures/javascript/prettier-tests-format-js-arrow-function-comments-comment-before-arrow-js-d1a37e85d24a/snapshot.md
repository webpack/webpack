## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] )[5,6] comment[7,25|9,23|7,9]/* =>[26,28] null[29,33] ;[33,34] name[35,36] =[37,38] ([39,40] )[40,41] =>[42,44] comment[45,62|47,60|45,47]/* null[63,67] ;[67,68] name[69,70] =[71,72] ([73,74] comment[74,94|76,92|74,76]/* )[94,95] =>[96,98] null[99,103] ;[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: AssignmentExpression[0,33] operator="="
      left: Identifier[0,1] name="a"
      right: ArrowFunctionExpression[4,33] expression
        body: Literal[29,33] raw="null"
  body[1]: ExpressionStatement[35,68]
    expression: AssignmentExpression[35,67] operator="="
      left: Identifier[35,36] name="a"
      right: ArrowFunctionExpression[39,67] expression
        body: Literal[63,67] raw="null"
  body[2]: ExpressionStatement[69,104]
    expression: AssignmentExpression[69,103] operator="="
      left: Identifier[69,70] name="a"
      right: ArrowFunctionExpression[73,103] expression
        body: Literal[99,103] raw="null"
```

## prints {"mode":"beautify"}: code

```
a = () => null;
a = () => null;
a = () => null;
```

## prints {"mode":"minify"}: code

```
a=()=>null;a=()=>null;a=()=>null;
```

## prints {"mode":"copy"}: code

```
a = () /* before arrow */ =>
null;
a = () => /* after arrow */
null;
a = (/* in parentheses */) =>
null;

```
