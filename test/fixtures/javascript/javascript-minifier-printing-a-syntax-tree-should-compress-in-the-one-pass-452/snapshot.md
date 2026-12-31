## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] for[13,16] ([16,17] ;[17,18] ;[18,19] )[19,20] switch[20,26] ([26,27] name[27,28] )[28,29] {[29,30] case[30,34] num[35,36] :[36,37] continue[37,45] }[45,46] }[46,47] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,47]
      body: ForStatement[13,46]
        body: SwitchStatement[20,46]
          discriminant: Identifier[27,28] name="d"
          cases: SwitchCase[30,45]
            test: Literal[35,36] value=1 raw="1"
            consequent: ContinueStatement[37,45]
```

## prints {"mode":"beautify"}: code

```
function f() {
  for (;;) switch (d) {
    case 1:
      continue;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){for(;;)switch(d){case 1:continue}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){for(;;)d}
```

## prints {"mode":"copy"}: code

```
function f(){for(;;)switch(d){case 1:continue}}
```
