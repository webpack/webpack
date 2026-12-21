## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] name[17,18] :[18,19] for[20,23] ([23,24] ;[24,25] ;[25,26] )[26,27] {[28,29] break[30,35] name[36,37] ;[37,38] }[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,12] name="bar"
    body: BlockStatement[15,42]
      body: LabeledStatement[17,40]
        label: Identifier[17,18] name="q"
        body: ForStatement[20,40]
          body: BlockStatement[28,40]
            body: BreakStatement[30,38]
              label: Identifier[36,37] name="q"
```

## prints {"mode":"beautify"}: code

```
function bar() {
  q: for (;;) {
    break q;
  }
}
```

## prints {"mode":"minify"}: code

```
function bar(){q:for(;;){break q}}
```

## prints {"mode":"copy"}: code

```
function bar() { q: for(;;) { break q; } }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    bar [9,12]
    #2 function FunctionDeclaration@0
      arguments
```
