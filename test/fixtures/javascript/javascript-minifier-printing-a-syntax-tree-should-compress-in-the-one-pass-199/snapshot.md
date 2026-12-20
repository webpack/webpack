## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] return[19,25] false[26,31] ;[31,32] else[32,36] return[37,43] true[44,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,49]
      body: IfStatement[14,48]
        test: Identifier[17,18] name="a"
        consequent: ReturnStatement[19,32]
          argument: Literal[26,31] value=false raw="false"
        alternate: ReturnStatement[37,48]
          argument: Literal[44,48] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) return false; else return true;
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a)return false;else return true}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(e){return!e}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a)return false;else return true}
```
