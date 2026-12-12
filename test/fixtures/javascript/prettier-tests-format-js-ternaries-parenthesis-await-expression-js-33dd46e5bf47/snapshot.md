## tokenizes: tokens

```
name[0,13] =[14,15] name[16,21] ([22,23] name[23,31] ?[34,35] name[36,59] :[62,63] name[64,91] )[91,92] ([92,93] name[93,97] .[97,98] name[98,105] ([105,106] name[106,110] .[110,111] name[111,118] ([118,119] name[119,127] )[127,128] )[128,129] )[129,130] ;[130,131] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body: ExpressionStatement[0,131]
    expression: AssignmentExpression[0,130] operator="="
      left: Identifier[0,13] name="stopDirectory"
      right: AwaitExpression[16,130]
        argument: CallExpression[22,130]
          callee: ConditionalExpression[23,91]
            test: Identifier[23,31] name="useCache"
            consequent: Identifier[36,59] name="memoizedFindProjectRoot"
            alternate: Identifier[64,91] name="findProjectRootWithoutCache"
          arguments: CallExpression[93,129]
            callee: MemberExpression[93,105]
              object: Identifier[93,97] name="path"
              property: Identifier[98,105] name="dirname"
            arguments: CallExpression[106,128]
              callee: MemberExpression[106,118]
                object: Identifier[106,110] name="path"
                property: Identifier[111,118] name="resolve"
              arguments: Identifier[119,127] name="filePath"
```

## prints {"mode":"beautify"}: code

```
stopDirectory =
  await (useCache ? memoizedFindProjectRoot : findProjectRootWithoutCache)(
    path.dirname(path.resolve(filePath))
  );
```

## prints {"mode":"minify"}: code

```
stopDirectory=await(useCache?memoizedFindProjectRoot:findProjectRootWithoutCache)(path.dirname(path.resolve(filePath)));
```

## prints {"mode":"copy"}: code

```
stopDirectory = await (useCache
  ? memoizedFindProjectRoot
  : findProjectRootWithoutCache)(path.dirname(path.resolve(filePath)));

```
