## tokenizes: tokens

```
name[0,1] ;[1,2] comment[3,10|5,8|3,5]/* comment[11,15|13,15|11,13]// ;[16,17] comment[18,25|20,23|18,20]/* name[27,30] ;[30,31] comment[32,40|34,40|32,34]// ;[41,42] comment[42,51|44,51|42,44]// ;[52,53] comment[53,61|55,61|53,55]// function[63,71] name[72,73] ([73,74] )[74,75] {[76,77] }[78,79] comment[80,88|82,88|80,82]// ;[89,90] comment[91,100|93,100|91,93]// name[102,103] =[104,105] ([106,107] name[110,111] comment[112,116|114,116|112,114]// +/-[119,120] comment[121,125|123,125|121,123]// name[128,129] comment[130,134|132,134|130,132]// +/-[137,138] comment[139,143|141,143|139,141]// name[146,147] comment[148,152|150,152|148,150]// +/-[155,156] comment[157,164|159,162|157,159]/* name[167,168] comment[169,173|171,173|169,171]// )[174,175] ;[175,176] end=177
```

## parses: tree

```
Program[0,177] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: EmptyStatement[16,17]
  body[2]: ExpressionStatement[27,31]
    expression: Identifier[27,30] name="foo"
  body[3]: EmptyStatement[41,42]
  body[4]: EmptyStatement[52,53]
  body[5]: FunctionDeclaration[63,79]
    id: Identifier[72,73] name="x"
    body: BlockStatement[76,79]
  body[6]: EmptyStatement[89,90]
  body[7]: ExpressionStatement[102,176]
    expression: AssignmentExpression[102,175] operator="="
      left: Identifier[102,103] name="a"
      right: BinaryExpression[110,168] operator="+"
        left: BinaryExpression[110,147] operator="+"
          left: BinaryExpression[110,129] operator="+"
            left: Identifier[110,111] name="b"
            right: Identifier[128,129] name="c"
          right: Identifier[146,147] name="d"
        right: Identifier[167,168] name="e"
```

## prints {"mode":"beautify"}: code

```
a;
foo;
function x() {}
a = b + c + d + e;
```

## prints {"mode":"minify"}: code

```
a;foo;function x(){}a=b+c+d+e;
```

## prints {"mode":"copy"}: code

```
a; /* a */ // b
; /* c */

foo; // first
;// second
;// third

function x() {
} // first
; // second

a = (
  b // 1
  + // 2
  c // 3
  + // 4
  d // 5
  + /* 6 */
  e // 7
);

```
