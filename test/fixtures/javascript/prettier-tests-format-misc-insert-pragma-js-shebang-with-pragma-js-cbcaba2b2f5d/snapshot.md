## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! comment[20,38|22,36|20,22]/* function[39,47] name[48,52] ([52,53] )[53,54] {[55,56] const[57,62] name[63,69] =[70,71] num[72,74] ;[74,75] name[75,82] .[82,83] name[83,86] ([86,87] string[87,143|88,142]="%s is the answer to life, the universe, and everything" ,[143,144] name[145,151] )[151,152] ;[152,153] }[153,154] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body: FunctionDeclaration[39,154]
    id: Identifier[48,52] name="test"
    body: BlockStatement[55,154]
      body[0]: VariableDeclaration[57,75] kind="const"
        declarations: VariableDeclarator[63,74]
          id: Identifier[63,69] name="answer"
          init: Literal[72,74] value=42 raw="42"
      body[1]: ExpressionStatement[75,153]
        expression: CallExpression[75,152]
          callee: MemberExpression[75,86]
            object: Identifier[75,82] name="console"
            property: Identifier[83,86] name="log"
          arguments[0]: Literal[87,143] value="%s is the answer to life, the universe, and everything" raw="\"%s is the answer to life, the universe, and everything\""
          arguments[1]: Identifier[145,151] name="answer"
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
/**
 * @format
 */
function test() { const answer = 42;console.log("%s is the answer to life, the universe, and everything", answer);}

```
