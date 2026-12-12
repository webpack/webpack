## tokenizes: tokens

```
name[0,1] _=[2,4] num[5,6] ;[6,7] name[8,9] _=[10,12] num[13,14] ;[14,15] name[16,17] _=[18,20] num[21,22] ;[22,23] name[24,25] _=[26,28] num[29,30] ;[30,31] name[32,33] _=[34,36] num[37,38] ;[38,39] name[40,41] _=[42,45] num[46,47] ;[47,48] name[49,50] _=[51,54] num[55,56] ;[56,57] name[58,59] _=[60,63] num[64,65] ;[65,66] name[67,68] _=[69,73] num[74,75] ;[75,76] name[77,78] _=[79,81] num[82,83] ;[83,84] name[85,86] _=[87,89] num[90,91] ;[91,92] name[93,94] _=[95,97] num[98,99] ;[99,100] name[101,102] _=[103,106] num[107,108] ;[108,109] name[110,111] _=[112,115] num[116,117] ;[117,118] name[119,120] _=[121,124] num[125,126] ;[126,127] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: AssignmentExpression[0,6] operator="+="
      left: Identifier[0,1] name="a"
      right: Literal[5,6] value=1 raw="1"
  body[1]: ExpressionStatement[8,15]
    expression: AssignmentExpression[8,14] operator="-="
      left: Identifier[8,9] name="a"
      right: Literal[13,14] value=1 raw="1"
  body[2]: ExpressionStatement[16,23]
    expression: AssignmentExpression[16,22] operator="*="
      left: Identifier[16,17] name="a"
      right: Literal[21,22] value=1 raw="1"
  body[3]: ExpressionStatement[24,31]
    expression: AssignmentExpression[24,30] operator="/="
      left: Identifier[24,25] name="a"
      right: Literal[29,30] value=1 raw="1"
  body[4]: ExpressionStatement[32,39]
    expression: AssignmentExpression[32,38] operator="%="
      left: Identifier[32,33] name="a"
      right: Literal[37,38] value=1 raw="1"
  body[5]: ExpressionStatement[40,48]
    expression: AssignmentExpression[40,47] operator="**="
      left: Identifier[40,41] name="a"
      right: Literal[46,47] value=1 raw="1"
  body[6]: ExpressionStatement[49,57]
    expression: AssignmentExpression[49,56] operator="<<="
      left: Identifier[49,50] name="a"
      right: Literal[55,56] value=1 raw="1"
  body[7]: ExpressionStatement[58,66]
    expression: AssignmentExpression[58,65] operator=">>="
      left: Identifier[58,59] name="a"
      right: Literal[64,65] value=1 raw="1"
  body[8]: ExpressionStatement[67,76]
    expression: AssignmentExpression[67,75] operator=">>>="
      left: Identifier[67,68] name="a"
      right: Literal[74,75] value=1 raw="1"
  body[9]: ExpressionStatement[77,84]
    expression: AssignmentExpression[77,83] operator="&="
      left: Identifier[77,78] name="a"
      right: Literal[82,83] value=1 raw="1"
  body[10]: ExpressionStatement[85,92]
    expression: AssignmentExpression[85,91] operator="|="
      left: Identifier[85,86] name="a"
      right: Literal[90,91] value=1 raw="1"
  body[11]: ExpressionStatement[93,100]
    expression: AssignmentExpression[93,99] operator="^="
      left: Identifier[93,94] name="a"
      right: Literal[98,99] value=1 raw="1"
  body[12]: ExpressionStatement[101,109]
    expression: AssignmentExpression[101,108] operator="&&="
      left: Identifier[101,102] name="a"
      right: Literal[107,108] value=1 raw="1"
  body[13]: ExpressionStatement[110,118]
    expression: AssignmentExpression[110,117] operator="||="
      left: Identifier[110,111] name="a"
      right: Literal[116,117] value=1 raw="1"
  body[14]: ExpressionStatement[119,127]
    expression: AssignmentExpression[119,126] operator="??="
      left: Identifier[119,120] name="a"
      right: Literal[125,126] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a += 1;
a -= 1;
a *= 1;
a /= 1;
a %= 1;
a **= 1;
a <<= 1;
a >>= 1;
a >>>= 1;
a &= 1;
a |= 1;
a ^= 1;
a &&= 1;
a ||= 1;
a ??= 1;
```

## prints {"mode":"minify"}: code

```
a+=1;a-=1;a*=1;a/=1;a%=1;a**=1;a<<=1;a>>=1;a>>>=1;a&=1;a|=1;a^=1;a&&=1;a||=1;a??=1;
```

## prints {"mode":"copy"}: code

```
a += 1; a -= 1; a *= 1; a /= 1; a %= 1; a **= 1; a <<= 1; a >>= 1; a >>>= 1; a &= 1; a |= 1; a ^= 1; a &&= 1; a ||= 1; a ??= 1;
```
