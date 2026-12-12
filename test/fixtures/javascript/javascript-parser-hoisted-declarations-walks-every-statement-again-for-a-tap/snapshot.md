## tokenizes: tokens

```
debugger[0,8] ;[8,9] function[10,18] name[19,24] ([24,25] )[25,26] {[27,28] if[29,31] ([32,33] name[33,38] )[38,39] {[40,41] debugger[42,50] ;[50,51] }[52,53] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: DebuggerStatement[0,9]
  body[1]: FunctionDeclaration[10,55]
    id: Identifier[19,24] name="outer"
    body: BlockStatement[27,55]
      body: IfStatement[29,53]
        test: Identifier[33,38] name="outer"
        consequent: BlockStatement[40,53]
          body: DebuggerStatement[42,51]
```

## prints {"mode":"beautify"}: code

```
debugger;
function outer() {
  if (outer) {
    debugger;
  }
}
```

## prints {"mode":"minify"}: code

```
debugger;function outer(){if(outer){debugger}}
```

## prints {"mode":"copy"}: code

```
debugger;
function outer() { if (outer) { debugger; } }
```
