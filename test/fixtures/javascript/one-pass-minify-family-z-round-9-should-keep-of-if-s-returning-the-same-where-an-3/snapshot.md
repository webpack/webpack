## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] return[21,27] name[28,29] .[29,30] name[30,35] ;[35,36] if[36,38] ([38,39] name[39,40] )[40,41] return[41,47] name[48,49] .[49,50] name[50,55] ;[55,56] return[56,62] name[63,64] .[64,65] name[65,70] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,71]
      body[0]: IfStatement[16,36]
        test: Identifier[19,20] name="a"
        consequent: ReturnStatement[21,36]
          argument: MemberExpression[28,35]
            object: Identifier[28,29] name="o"
            property: Identifier[30,35] name="value"
      body[1]: IfStatement[36,56]
        test: Identifier[39,40] name="b"
        consequent: ReturnStatement[41,56]
          argument: MemberExpression[48,55]
            object: Identifier[48,49] name="o"
            property: Identifier[50,55] name="value"
      body[2]: ReturnStatement[56,70]
        argument: MemberExpression[63,70]
          object: Identifier[63,64] name="o"
          property: Identifier[65,70] name="value"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) return o.value;
  if (b) return o.value;
  return o.value;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a)return o.value;if(b)return o.value;return o.value}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a)return o.value;if(b)return o.value;return o.value}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a,b){return o.value}
```
