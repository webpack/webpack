## tokenizes: tokens

```
name[0,68] ([68,69] ([72,73] name[73,74] ,[74,75] name[80,81] )[81,82] =>[83,85] {[86,87] name[92,99] .[99,100] name[100,103] ([103,104] )[104,105] }[108,109] )[110,111] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body: ExpressionStatement[0,111]
    expression: CallExpression[0,111]
      callee: Identifier[0,68] name="all_verylongcall_verylongcall_verylongcall_verylongcall_verylongcall"
      arguments: ArrowFunctionExpression[72,109]
        params[0]: Identifier[73,74] name="a"
        params[1]: Identifier[80,81] name="b"
        body: BlockStatement[86,109]
          body: ExpressionStatement[92,105]
            expression: CallExpression[92,105]
              callee: MemberExpression[92,103]
                object: Identifier[92,99] name="console"
                property: Identifier[100,103] name="log"
```

## prints {"mode":"beautify"}: code

```
all_verylongcall_verylongcall_verylongcall_verylongcall_verylongcall(
  (a, b) => {
    console.log();
  }
);
```

## prints {"mode":"minify"}: code

```
all_verylongcall_verylongcall_verylongcall_verylongcall_verylongcall((a,b)=>{console.log()});
```

## prints {"mode":"copy"}: code

```
all_verylongcall_verylongcall_verylongcall_verylongcall_verylongcall(
  (a,

   b) => {
    console.log()
  }
)

```
