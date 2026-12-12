## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] while[16,21] ([22,23] name[23,24] )[24,25] {[26,27] if[30,32] ([33,34] name[34,35] )[35,36] throw[37,42] name[43,44] ;[44,45] throw[48,53] name[54,55] ;[55,56] }[58,59] }[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: FunctionDeclaration[0,61]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,61]
      body: WhileStatement[16,59]
        test: Identifier[23,24] name="x"
        body: BlockStatement[26,59]
          body[0]: IfStatement[30,45]
            test: Identifier[34,35] name="y"
            consequent: ThrowStatement[37,45]
              argument: Identifier[43,44] name="a"
          body[1]: ThrowStatement[48,56]
            argument: Identifier[54,55] name="b"
```

## prints {"mode":"beautify"}: code

```
function f() {
  while (x) {
    if (y) throw a;
    throw b;
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){while(x){if(y)throw a;throw b}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(){for(;x;)throw y?a:b}
```

## prints {"mode":"copy"}: code

```
function f() {
	while (x) {
		if (y) throw a;
		throw b;
	}
}

```
