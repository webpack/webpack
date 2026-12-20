## tokenizes: tokens

```
comment[0,11|2,9|0,2]/* name[12,13] =[14,15] num[16,17] ;[17,18] comment[19,26|21,26|19,21]// comment[27,37|29,35|27,29]/* name[38,39] =[40,41] num[42,43] ;[43,44] comment[45,56|47,54|45,47]/* end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: ExpressionStatement[12,18]
    expression: AssignmentExpression[12,17] operator="="
      left: Identifier[12,13] name="x"
      right: Literal[16,17] value=1 raw="1"
  body[1]: ExpressionStatement[38,44]
    expression: AssignmentExpression[38,43] operator="="
      left: Identifier[38,39] name="y"
      right: Literal[42,43] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = 1;
y = 2;
```

## prints {"mode":"minify"}: code

```
x=1;y=2;
```

## prints {"mode":"copy"}: code

```
/* block */ x = 1; // line
/** doc */ y = 2; /*
multi
*/
```
