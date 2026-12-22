## tokenizes: tokens

```
num[0,1] ?[2,3] name[4,8] :[9,10] {[11,12] name[13,14] :[14,15] num[16,17] }[18,19] error[21,24]:unterminated-reg-exp end=21
```

## parses: tree

```
Program[0,94] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: ConditionalExpression[0,23]
      test: Literal[0,1] value=0 raw="0"
      consequent: Identifier[4,8] name="gone"
      alternate: BinaryExpression[11,23] operator="/"
        left: ObjectExpression[11,19]
          properties: Property[13,17] kind="init"
            key: Identifier[13,14] name="b"
            value: Literal[16,17] value=1 raw="1"
        right: Literal[22,23] value=2 raw="2"
  body[1]: ExpressionStatement[25,51]
    expression: ConditionalExpression[25,50]
      test: Literal[25,26] value=1 raw="1"
      consequent: FunctionExpression[29,43]
        body: BlockStatement[41,43]
      alternate: Identifier[46,50] name="gone"
  body[2]: ExpressionStatement[52,72]
    expression: ConditionalExpression[52,71]
      test: Literal[52,53] value=0 raw="0"
      consequent: Identifier[56,60] name="gone"
      alternate: ClassExpression[63,71]
        body: ClassBody[69,71]
  body[3]: ExpressionStatement[73,93]
    expression: CallExpression[73,92]
      callee: MemberExpression[73,84]
        object: Identifier[73,80] name="console"
        property: Identifier[81,84] name="log"
      arguments: Literal[85,91] value="kept" raw="\"kept\""
```

## prints {"mode":"beautify"}: code

```
0 ? gone : { b: 1 } / 2;
1 ? function () {} : gone;
0 ? gone : class {};
console.log("kept");
```

## prints {"mode":"minify"}: code

```
0?gone:{b:1}/2;1?function(){}:gone;0?gone:class{};console.log("kept");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("kept");
```

## prints {"mode":"minify","compress":{"pureConversions":false},"mangle":true}: code

```
console.log("kept");
```

## prints {"mode":"copy"}: code

```
0 ? gone : { b: 1 } / 2;
1 ? function () {} : gone;
0 ? gone : class {};
console.log("kept");

```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
0&&gone,1||gone,0&&gone,console.log("kept");
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
({b:1}/2),(function(){}),(class{}),console.log("kept");
```
