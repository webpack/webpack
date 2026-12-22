## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,18] )[18,19] {[19,20] if[20,22] ([22,23] name[23,24] )[24,25] return[25,31] name[32,33] .[33,34] name[34,39] ;[39,40] if[40,42] ([42,43] name[43,48] )[48,49] return[49,55] name[56,57] .[57,58] name[58,63] ;[63,64] return[64,70] name[71,76] }[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body: FunctionDeclaration[0,77]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,18] name="other"
    body: BlockStatement[19,77]
      body[0]: IfStatement[20,40]
        test: Identifier[23,24] name="a"
        consequent: ReturnStatement[25,40]
          argument: MemberExpression[32,39]
            object: Identifier[32,33] name="o"
            property: Identifier[34,39] name="value"
      body[1]: IfStatement[40,64]
        test: Identifier[43,48] name="other"
        consequent: ReturnStatement[49,64]
          argument: MemberExpression[56,63]
            object: Identifier[56,57] name="o"
            property: Identifier[58,63] name="value"
      body[2]: ReturnStatement[64,76]
        argument: Identifier[71,76] name="other"
```

## prints {"mode":"beautify"}: code

```
function f(a, other) {
  if (a) return o.value;
  if (other) return o.value;
  return other;
}
```

## prints {"mode":"minify"}: code

```
function f(a,other){if(a)return o.value;if(other)return o.value;return other}
```

## prints {"mode":"copy"}: code

```
function f(a,other){if(a)return o.value;if(other)return o.value;return other}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,other){return a?o.value:other&&o.value}
```
