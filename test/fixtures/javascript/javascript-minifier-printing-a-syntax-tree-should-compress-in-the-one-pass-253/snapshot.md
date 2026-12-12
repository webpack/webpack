## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] ;[27,28] if[28,30] ([30,31] name[31,32] )[32,33] return[33,39] num[40,41] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,42]
      body[0]: IfStatement[16,28]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,28]
      body[1]: IfStatement[28,41]
        test: Identifier[31,32] name="b"
        consequent: ReturnStatement[33,41]
          argument: Literal[40,41] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return;
  if (b) return 1;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return;if(b)return 1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f,n){if(!f&&n)return 1}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return;if(b)return 1}
```
