## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,8] .[8,9] name[9,11] ([11,12] string[12,15|13,14]="a" ,[15,16] string[16,19|17,18]="b" )[19,20] ,[20,21] name[21,26] .[26,27] name[27,29] ([29,30] )[30,31] ,[31,32] name[32,37] .[37,38] name[38,40] ([40,41] ...[41,44] name[44,45] ,[45,46] num[46,47] )[47,48] ,[48,49] name[49,54] ?.[54,56] name[56,58] ([58,59] num[59,60] )[60,61] ][61,62] ;[62,63] function[63,71] name[72,73] ([73,74] name[74,79] )[79,80] {[80,81] return[81,87] name[88,93] .[93,94] name[94,96] ([96,97] num[97,98] )[98,99] }[99,100] end=100
```

## parses: tree

```
Program[0,100] sourceType="module"
  body[0]: ExpressionStatement[0,63]
    expression: AssignmentExpression[0,62] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,62]
        elements[0]: CallExpression[3,20]
          callee: MemberExpression[3,11]
            object: Identifier[3,8] name="Array"
            property: Identifier[9,11] name="of"
          arguments[0]: Literal[12,15] value="a" raw="\"a\""
          arguments[1]: Literal[16,19] value="b" raw="\"b\""
        elements[1]: CallExpression[21,31]
          callee: MemberExpression[21,29]
            object: Identifier[21,26] name="Array"
            property: Identifier[27,29] name="of"
        elements[2]: CallExpression[32,48]
          callee: MemberExpression[32,40]
            object: Identifier[32,37] name="Array"
            property: Identifier[38,40] name="of"
          arguments[0]: SpreadElement[41,45]
            argument: Identifier[44,45] name="a"
          arguments[1]: Literal[46,47] value=1 raw="1"
        elements[3]: ChainExpression[49,61]
          expression: CallExpression[49,61]
            callee: MemberExpression[49,58] optional
              object: Identifier[49,54] name="Array"
              property: Identifier[56,58] name="of"
            arguments: Literal[59,60] value=1 raw="1"
  body[1]: FunctionDeclaration[63,100]
    id: Identifier[72,73] name="f"
    params: Identifier[74,79] name="Array"
    body: BlockStatement[80,100]
      body: ReturnStatement[81,99]
        argument: CallExpression[88,99]
          callee: MemberExpression[88,96]
            object: Identifier[88,93] name="Array"
            property: Identifier[94,96] name="of"
          arguments: Literal[97,98] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = [Array.of("a", "b"), Array.of(), Array.of(...a, 1), Array?.of(1)];
function f(Array) {
  return Array.of(1);
}
```

## prints {"mode":"minify"}: code

```
x=[Array.of("a","b"),Array.of(),Array.of(...a,1),Array?.of(1)];function f(Array){return Array.of(1)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[["a","b"],[],[...a,1],Array?.of(1)];function f(r){return r.of(1)}
```

## prints {"mode":"copy"}: code

```
x=[Array.of("a","b"),Array.of(),Array.of(...a,1),Array?.of(1)];function f(Array){return Array.of(1)}
```
