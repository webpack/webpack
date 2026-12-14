## tokenizes: tokens

```
num[0,1] ==/!=/===/!==[2,4] name[5,8] [[8,9] num[9,10] ][10,11] ;[11,12] if[13,15] ([16,17] name[17,18] )[18,19] num[20,21] ==/!=/===/!==[22,25] name[26,29] [[29,30] num[30,31] ][31,32] ([32,33] )[33,34] ;[34,35] name[36,37] ([37,38] )[38,39] ;[39,40] num[41,42] ==/!=/===/!==[43,45] name[46,49] [[49,50] num[50,51] ][51,52] ;[52,53] if[54,56] ([57,58] name[58,59] )[59,60] name[61,62] ([62,63] )[63,64] ;[64,65] else[66,70] num[71,72] ==/!=/===/!==[73,75] name[76,79] [[79,80] num[80,81] ][81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="script"
  body[0]: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator="=="
      left: Literal[0,1] value=1 raw="1"
      right: MemberExpression[5,11] computed
        object: Identifier[5,8] name="let"
        property: Literal[9,10] value=0 raw="0"
  body[1]: IfStatement[13,35]
    test: Identifier[17,18] name="a"
    consequent: ExpressionStatement[20,35]
      expression: BinaryExpression[20,34] operator="==="
        left: Literal[20,21] value=1 raw="1"
        right: CallExpression[26,34]
          callee: MemberExpression[26,32] computed
            object: Identifier[26,29] name="let"
            property: Literal[30,31] value=0 raw="0"
  body[2]: ExpressionStatement[36,40]
    expression: CallExpression[36,39]
      callee: Identifier[36,37] name="b"
  body[3]: ExpressionStatement[41,53]
    expression: BinaryExpression[41,52] operator="=="
      left: Literal[41,42] value=1 raw="1"
      right: MemberExpression[46,52] computed
        object: Identifier[46,49] name="let"
        property: Literal[50,51] value=1 raw="1"
  body[4]: IfStatement[54,83]
    test: Identifier[58,59] name="c"
    consequent: ExpressionStatement[61,65]
      expression: CallExpression[61,64]
        callee: Identifier[61,62] name="d"
    alternate: ExpressionStatement[71,83]
      expression: BinaryExpression[71,82] operator="=="
        left: Literal[71,72] value=1 raw="1"
        right: MemberExpression[76,82] computed
          object: Identifier[76,79] name="let"
          property: Literal[80,81] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:5)
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
(let[0])==1,a&&let[0](),b(),(let[1])==1,c?d():let[2]==1;
```

## prints {"mode":"minify","compress":{},"mangle":{},"format":{"comments":false},"sourceType":"script"}: code

```
(let[0])==1,a&&let[0](),b(),(let[1])==1,c?d():let[2]==1;
```
