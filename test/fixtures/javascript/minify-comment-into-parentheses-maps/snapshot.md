## tokenizes: tokens

```
name[0,7] =[8,9] num[10,11] *[12,13] comment[14,22|16,20|14,16]/* ([23,24] name[24,28] +/-[29,30] name[31,36] )[36,37] ;[37,38] name[39,45] =[46,47] num[48,49] *[50,51] comment[52,60|54,58|52,54]/* ([61,62] name[62,65] +/-[66,67] comment[68,76|70,74|68,70]/* ([77,78] name[78,81] ,[81,82] name[83,88] )[88,89] +/-[90,91] name[92,96] *[97,98] comment[99,107|101,105|99,101]/* ([108,109] name[109,113] +/-[114,115] name[116,119] )[119,120] )[120,121] ;[121,122] name[123,129] =[130,131] num[132,133] *[134,135] comment[136,144|138,142|136,138]/* ([145,146] ([146,147] comment[147,155|149,153|147,149]/* name[156,161] ,[161,162] name[163,168] )[168,169] [[169,170] name[170,174] ][174,175] +/-[176,177] name[178,181] )[181,182] ;[182,183] end=184
```

## parses: tree

```
Program[0,184] sourceType="module"
  body[0]: ExpressionStatement[0,38]
    expression: AssignmentExpression[0,37] operator="="
      left: Identifier[0,7] name="wrapped"
      right: BinaryExpression[10,37] operator="*"
        left: Literal[10,11] value=2 raw="2"
        right: BinaryExpression[24,36] operator="+"
          left: Identifier[24,28] name="left"
          right: Identifier[31,36] name="right"
  body[1]: ExpressionStatement[39,122]
    expression: AssignmentExpression[39,121] operator="="
      left: Identifier[39,45] name="nested"
      right: BinaryExpression[48,121] operator="*"
        left: Literal[48,49] value=3 raw="3"
        right: BinaryExpression[62,120] operator="+"
          left: BinaryExpression[62,89] operator="+"
            left: Identifier[62,65] name="one"
            right: SequenceExpression[78,88]
              expressions[0]: Identifier[78,81] name="two"
              expressions[1]: Identifier[83,88] name="three"
          right: BinaryExpression[92,120] operator="*"
            left: Identifier[92,96] name="four"
            right: BinaryExpression[109,119] operator="+"
              left: Identifier[109,113] name="five"
              right: Identifier[116,119] name="six"
  body[2]: ExpressionStatement[123,183]
    expression: AssignmentExpression[123,182] operator="="
      left: Identifier[123,129] name="opened"
      right: BinaryExpression[132,182] operator="*"
        left: Literal[132,133] value=4 raw="4"
        right: BinaryExpression[146,181] operator="+"
          left: MemberExpression[146,175] computed
            object: SequenceExpression[156,168]
              expressions[0]: Identifier[156,161] name="seven"
              expressions[1]: Identifier[163,168] name="eight"
            property: Identifier[170,174] name="nine"
          right: Identifier[178,181] name="ten"
```

## prints {"mode":"beautify"}: code

```
wrapped = 2 * (left + right);
nested = 3 * (one + (two, three) + four * (five + six));
opened = 4 * ((seven, eight)[nine] + ten);
```

## prints {"mode":"minify"}: code

```
wrapped=2*(left+right);nested=3*(one+(two,three)+four*(five+six));opened=4*((seven,eight)[nine]+ten);
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
wrapped=2*(/*! 1 */left+right);nested=3*(/*! 2 */one+(/*! 3 */two,three)+four*(/*! 4 */five+six));opened=4*(/*! 5 */ /*! 6 */(seven,eight)[nine]+ten);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
wrapped=2*(/*! 1 */left+right),nested=3*(/*! 2 */one+(/*! 3 */two,three)+four*(/*! 4 */five+six)),opened=4*(/*! 5 */ /*! 6 */(seven,eight)[nine]+ten);
```

## prints {"mode":"copy"}: code

```
wrapped = 2 * /*! 1 */ (left + right);
nested = 3 * /*! 2 */ (one + /*! 3 */ (two, three) + four * /*! 4 */ (five + six));
opened = 4 * /*! 5 */ ((/*! 6 */ seven, eight)[nine] + ten);

```
