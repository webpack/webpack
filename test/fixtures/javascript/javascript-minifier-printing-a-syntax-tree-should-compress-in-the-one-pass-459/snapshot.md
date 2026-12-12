## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] name[20,21] ([21,22] )[22,23] )[23,24] {[24,25] case[25,29] num[30,31] :[31,32] debugger[32,40] }[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,42]
      body: SwitchStatement[13,41]
        discriminant: CallExpression[20,23]
          callee: Identifier[20,21] name="g"
        cases: SwitchCase[25,40]
          test: Literal[30,31] value=2 raw="2"
          consequent: DebuggerStatement[32,40]
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (g()) {
    case 2:
    debugger;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(g()){case 2:debugger}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(g()===2){}}
```

## prints {"mode":"copy"}: code

```
function f(){switch(g()){case 2:debugger}}
```
