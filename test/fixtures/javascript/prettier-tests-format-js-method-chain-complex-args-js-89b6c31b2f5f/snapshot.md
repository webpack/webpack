## tokenizes: tokens

```
name[0,6] .[6,7] name[7,14] ([14,15] name[18,22] .[22,23] name[23,32] ([32,33] )[33,34] .[39,40] name[40,45] ([45,46] name[46,50] .[50,51] name[51,53] .[53,54] name[54,56] ([56,57] num[57,59] )[59,60] )[60,61] .[66,67] name[67,72] ([72,73] name[73,77] .[77,78] name[78,87] .[87,88] name[88,90] ([90,91] true[91,95] )[95,96] )[96,97] )[98,99] ;[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body: ExpressionStatement[0,100]
    expression: CallExpression[0,99]
      callee: MemberExpression[0,14]
        object: Identifier[0,6] name="client"
        property: Identifier[7,14] name="execute"
      arguments: CallExpression[18,97]
        callee: MemberExpression[18,72]
          object: CallExpression[18,61]
            callee: MemberExpression[18,45]
              object: CallExpression[18,34]
                callee: MemberExpression[18,32]
                  object: Identifier[18,22] name="Post"
                  property: Identifier[23,32] name="selectAll"
              property: Identifier[40,45] name="where"
            arguments: CallExpression[46,60]
              callee: MemberExpression[46,56]
                object: MemberExpression[46,53]
                  object: Identifier[46,50] name="Post"
                  property: Identifier[51,53] name="id"
                property: Identifier[54,56] name="eq"
              arguments: Literal[57,59] value=42 raw="42"
          property: Identifier[67,72] name="where"
        arguments: CallExpression[73,96]
          callee: MemberExpression[73,90]
            object: MemberExpression[73,87]
              object: Identifier[73,77] name="Post"
              property: Identifier[78,87] name="published"
            property: Identifier[88,90] name="eq"
          arguments: Literal[91,95] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
client.execute(
  Post.selectAll().where(Post.id.eq(42)).where(Post.published.eq(true))
);
```

## prints {"mode":"minify"}: code

```
client.execute(Post.selectAll().where(Post.id.eq(42)).where(Post.published.eq(true)));
```

## prints {"mode":"copy"}: code

```
client.execute(
  Post.selectAll()
    .where(Post.id.eq(42))
    .where(Post.published.eq(true))
);

```
