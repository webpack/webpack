## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,18] )[18,19] {[19,20] if[20,22] ([22,23] name[23,24] )[24,25] return[25,31] name[32,37] ;[37,38] if[38,40] ([40,41] name[41,46] )[46,47] return[47,53] name[54,59] ;[59,60] return[60,66] name[67,68] ([68,69] )[69,70] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,18] name="value"
    body: BlockStatement[19,71]
      body[0]: IfStatement[20,38]
        test: Identifier[23,24] name="a"
        consequent: ReturnStatement[25,38]
          argument: Identifier[32,37] name="value"
      body[1]: IfStatement[38,60]
        test: Identifier[41,46] name="value"
        consequent: ReturnStatement[47,60]
          argument: Identifier[54,59] name="value"
      body[2]: ReturnStatement[60,70]
        argument: CallExpression[67,70]
          callee: Identifier[67,68] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a, value) {
  if (a) return value;
  if (value) return value;
  return g();
}
```

## prints {"mode":"minify"}: code

```
function f(a,value){if(a)return value;if(value)return value;return g()}
```

## prints {"mode":"copy"}: code

```
function f(a,value){if(a)return value;if(value)return value;return g()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,value){return a?value:value||g()}
```
