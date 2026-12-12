## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] name[17,18] in[19,21] name[22,23] )[23,24] {[24,25] continue[25,33] }[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,35]
      body: ForInStatement[13,34]
        left: Identifier[17,18] name="k"
        right: Identifier[22,23] name="o"
        body: BlockStatement[24,34]
          body: ContinueStatement[25,33]
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (k in o) {
    continue;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){for(k in o){continue}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(k in o);}
```

## prints {"mode":"copy"}: code

```
function f(){for(k in o){continue}}
```
