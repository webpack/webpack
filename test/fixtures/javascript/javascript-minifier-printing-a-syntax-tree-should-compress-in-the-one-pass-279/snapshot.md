## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] [[19,20] [[20,21] num[21,22] ][22,23] .[23,24] name[24,30] ,[30,31] string[31,35|32,34]="ab" .[35,36] name[36,42] ,[42,43] regexp[43,46|44,45]=/a/ .[46,47] name[47,53] ,[53,54] num[54,56]=1 .[56,57] name[57,63] ][63,64] }[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: FunctionDeclaration[0,65]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,65]
      body: ReturnStatement[13,64]
        argument: ArrayExpression[19,64]
          elements[0]: MemberExpression[20,30]
            object: ArrayExpression[20,23]
              elements: Literal[21,22] value=1 raw="1"
            property: Identifier[24,30] name="source"
          elements[1]: MemberExpression[31,42]
            object: Literal[31,35] value="ab" raw="\"ab\""
            property: Identifier[36,42] name="source"
          elements[2]: MemberExpression[43,53]
            object: Literal[43,46] raw="/a/"
            property: Identifier[47,53] name="length"
          elements[3]: MemberExpression[54,63]
            object: Literal[54,56] value=1 raw="1."
            property: Identifier[57,63] name="length"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return [[1].source, "ab".source, /a/.length, 1..length];
}
```

## prints {"mode":"minify"}: code

```
function f(){return[[1].source,"ab".source,/a/.length,1..length]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return[void 0,"ab".source,/a/.length,1..length]}
```

## prints {"mode":"copy"}: code

```
function f(){return[[1].source,"ab".source,/a/.length,1..length]}
```
