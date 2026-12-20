## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! function[20,28] name[29,33] ([33,34] )[34,35] {[36,37] const[38,43] name[44,50] =[51,52] num[53,55] ;[55,56] name[56,63] .[63,64] name[64,67] ([67,68] string[68,124|69,123]="%s is the answer to life, the universe, and everything" ,[124,125] name[126,132] )[132,133] ;[133,134] }[134,135] end=136
```

## parses: tree

```
Program[0,136] sourceType="module"
  body: FunctionDeclaration[20,135]
    id: Identifier[29,33] name="test"
    body: BlockStatement[36,135]
      body[0]: VariableDeclaration[38,56] kind="const"
        declarations: VariableDeclarator[44,55]
          id: Identifier[44,50] name="answer"
          init: Literal[53,55] value=42 raw="42"
      body[1]: ExpressionStatement[56,134]
        expression: CallExpression[56,133]
          callee: MemberExpression[56,67]
            object: Identifier[56,63] name="console"
            property: Identifier[64,67] name="log"
          arguments[0]: Literal[68,124] value="%s is the answer to life, the universe, and everything" raw="\"%s is the answer to life, the universe, and everything\""
          arguments[1]: Identifier[126,132] name="answer"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
function test() {
  const answer = 42;
  console.log("%s is the answer to life, the universe, and everything", answer);
}
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
function test(){const answer=42;console.log("%s is the answer to life, the universe, and everything",answer)}
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
function test() { const answer = 42;console.log("%s is the answer to life, the universe, and everything", answer);}

```
