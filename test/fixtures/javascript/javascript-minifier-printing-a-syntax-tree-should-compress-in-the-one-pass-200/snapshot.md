## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] true[28,32] ;[32,33] if[33,35] ([35,36] name[36,37] )[37,38] return[38,44] num[45,46] ;[46,47] return[47,53] false[54,59] }[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: FunctionDeclaration[0,60]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,60]
      body[0]: IfStatement[16,33]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,33]
          argument: Literal[28,32] value=true raw="true"
      body[1]: IfStatement[33,47]
        test: Identifier[36,37] name="b"
        consequent: ReturnStatement[38,47]
          argument: Literal[45,46] value=1 raw="1"
      body[2]: ReturnStatement[47,59]
        argument: Literal[54,59] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return true;
  if (b) return 1;
  return false;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return true;if(b)return 1;return false}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(r,e){return r?!0:e?1:!1}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return true;if(b)return 1;return false}
```
