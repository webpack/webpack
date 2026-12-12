## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] if[17,19] ([20,21] true[21,25] )[25,26] {[27,28] name[33,37] ([37,38] string[38,61|39,60]="this line is 79 chars" ,[61,62] string[63,69|64,68]="long" ,[69,70] string[71,82|72,81]="it should" ,[82,83] string[84,105|85,104]="stay as single line" )[105,106] ;[106,107] }[110,111] }[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body: FunctionDeclaration[0,113]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,113]
      body: IfStatement[17,111]
        test: Literal[21,25] value=true raw="true"
        consequent: BlockStatement[27,111]
          body: ExpressionStatement[33,107]
            expression: CallExpression[33,106]
              callee: Identifier[33,37] name="call"
              arguments[0]: Literal[38,61] value="this line is 79 chars" raw="\"this line is 79 chars\""
              arguments[1]: Literal[63,69] value="long" raw="\"long\""
              arguments[2]: Literal[71,82] value="it should" raw="\"it should\""
              arguments[3]: Literal[84,105] value="stay as single line" raw="\"stay as single line\""
```

## prints {"mode":"beautify"}: code

```
function f() {
  if (true) {
    call("this line is 79 chars", "long", "it should", "stay as single line");
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){if(true){call("this line is 79 chars","long","it should","stay as single line")}}
```

## prints {"mode":"copy"}: code

```
function f() {
  if (true) {
    call("this line is 79 chars", "long", "it should", "stay as single line");
  }
}

```
