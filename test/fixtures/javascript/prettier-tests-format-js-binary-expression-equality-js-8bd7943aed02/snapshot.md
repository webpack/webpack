## tokenizes: tokens

```
name[0,1] ==/!=/===/!==[2,4] name[5,6] ==/!=/===/!==[7,9] name[10,11] ;[11,12] name[13,14] ==/!=/===/!==[15,17] name[18,19] ==/!=/===/!==[20,22] name[23,24] ;[24,25] name[26,27] ==/!=/===/!==[28,30] name[31,32] ==/!=/===/!==[33,35] name[36,37] ;[37,38] name[39,40] ==/!=/===/!==[41,43] name[44,45] ==/!=/===/!==[46,48] name[49,50] ;[50,51] name[53,54] ==/!=/===/!==[55,58] name[59,60] ==/!=/===/!==[61,64] name[65,66] ;[66,67] name[68,69] ==/!=/===/!==[70,73] name[74,75] ==/!=/===/!==[76,79] name[80,81] ;[81,82] name[83,84] ==/!=/===/!==[85,88] name[89,90] ==/!=/===/!==[91,94] name[95,96] ;[96,97] name[98,99] ==/!=/===/!==[100,103] name[104,105] ==/!=/===/!==[106,109] name[110,111] ;[111,112] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator="=="
      left: BinaryExpression[0,6] operator="=="
        left: Identifier[0,1] name="x"
        right: Identifier[5,6] name="y"
      right: Identifier[10,11] name="z"
  body[1]: ExpressionStatement[13,25]
    expression: BinaryExpression[13,24] operator="=="
      left: BinaryExpression[13,19] operator="!="
        left: Identifier[13,14] name="x"
        right: Identifier[18,19] name="y"
      right: Identifier[23,24] name="z"
  body[2]: ExpressionStatement[26,38]
    expression: BinaryExpression[26,37] operator="!="
      left: BinaryExpression[26,32] operator="=="
        left: Identifier[26,27] name="x"
        right: Identifier[31,32] name="y"
      right: Identifier[36,37] name="z"
  body[3]: ExpressionStatement[39,51]
    expression: BinaryExpression[39,50] operator="!="
      left: BinaryExpression[39,45] operator="!="
        left: Identifier[39,40] name="x"
        right: Identifier[44,45] name="y"
      right: Identifier[49,50] name="z"
  body[4]: ExpressionStatement[53,67]
    expression: BinaryExpression[53,66] operator="==="
      left: BinaryExpression[53,60] operator="==="
        left: Identifier[53,54] name="x"
        right: Identifier[59,60] name="y"
      right: Identifier[65,66] name="z"
  body[5]: ExpressionStatement[68,82]
    expression: BinaryExpression[68,81] operator="==="
      left: BinaryExpression[68,75] operator="!=="
        left: Identifier[68,69] name="x"
        right: Identifier[74,75] name="y"
      right: Identifier[80,81] name="z"
  body[6]: ExpressionStatement[83,97]
    expression: BinaryExpression[83,96] operator="!=="
      left: BinaryExpression[83,90] operator="==="
        left: Identifier[83,84] name="x"
        right: Identifier[89,90] name="y"
      right: Identifier[95,96] name="z"
  body[7]: ExpressionStatement[98,112]
    expression: BinaryExpression[98,111] operator="!=="
      left: BinaryExpression[98,105] operator="!=="
        left: Identifier[98,99] name="x"
        right: Identifier[104,105] name="y"
      right: Identifier[110,111] name="z"
```

## prints {"mode":"beautify"}: code

```
x == y == z;
x != y == z;
x == y != z;
x != y != z;

x === y === z;
x !== y === z;
x === y !== z;
x !== y !== z;
```

## prints {"mode":"minify"}: code

```
x==y==z;x!=y==z;x==y!=z;x!=y!=z;x===y===z;x!==y===z;x===y!==z;x!==y!==z;
```

## prints {"mode":"copy"}: code

```
x == y == z;
x != y == z;
x == y != z;
x != y != z;

x === y === z;
x !== y === z;
x === y !== z;
x !== y !== z;

```
