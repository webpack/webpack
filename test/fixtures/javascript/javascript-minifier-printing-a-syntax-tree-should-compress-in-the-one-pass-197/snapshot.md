## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] num[28,29] ;[29,30] else[30,34] if[35,37] ([37,38] name[38,39] )[39,40] return[40,46] num[47,48] ;[48,49] else[49,53] return[54,60] num[61,62] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,63]
      body: IfStatement[16,62]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,30]
          argument: Literal[28,29] value=1 raw="1"
        alternate: IfStatement[35,62]
          test: Identifier[38,39] name="b"
          consequent: ReturnStatement[40,49]
            argument: Literal[47,48] value=2 raw="2"
          alternate: ReturnStatement[54,62]
            argument: Literal[61,62] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return 1; else if (b) return 2; else return 3;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return 1;else if(b)return 2;else return 3}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e,r){return e?1:r?2:3}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return 1;else if(b)return 2;else return 3}
```
