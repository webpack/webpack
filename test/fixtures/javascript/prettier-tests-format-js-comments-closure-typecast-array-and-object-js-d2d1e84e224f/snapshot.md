## tokenizes: tokens

```
name[0,3] =[4,5] comment[6,20|8,18|6,8]/* ([21,22] {[22,23] comment[26,36|28,36|26,28]// name[39,44] ,[44,45] name[48,54] ,[54,55] ...[58,61] name[61,68] ,[68,69] }[70,71] )[71,72] ;[72,73] name[75,78] =[79,80] comment[81,95|83,93|81,83]/* ([96,97] [[97,98] comment[101,111|103,111|101,103]// name[114,119] ,[119,120] name[123,129] ,[129,130] ...[133,136] name[136,143] ,[143,144] ][145,146] )[146,147] ;[147,148] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: ExpressionStatement[0,73]
    expression: AssignmentExpression[0,72] operator="="
      left: Identifier[0,3] name="foo"
      right: ObjectExpression[22,71]
        properties[0]: Property[39,44] shorthand kind="init"
          key: Identifier[39,44] name="width"
          value: Identifier[39,44] name="width"
        properties[1]: Property[48,54] shorthand kind="init"
          key: Identifier[48,54] name="height"
          value: Identifier[48,54] name="height"
        properties[2]: SpreadElement[58,68]
          argument: Identifier[61,68] name="margins"
  body[1]: ExpressionStatement[75,148]
    expression: AssignmentExpression[75,147] operator="="
      left: Identifier[75,78] name="foo"
      right: ArrayExpression[97,146]
        elements[0]: Identifier[114,119] name="width"
        elements[1]: Identifier[123,129] name="height"
        elements[2]: SpreadElement[133,143]
          argument: Identifier[136,143] name="margins"
```

## prints {"mode":"beautify"}: code

```
foo = {
  width: width,
  height: height,
  ...margins,
};

foo = [width, height, ...margins];
```

## prints {"mode":"minify"}: code

```
foo={width:width,height:height,...margins};foo=[width,height,...margins];
```

## prints {"mode":"copy"}: code

```
foo = /** @type A */ ({
  // comment
  width,
  height,
  ...margins,
});

foo = /** @type A */ ([
  // comment
  width,
  height,
  ...margins,
]);

```
