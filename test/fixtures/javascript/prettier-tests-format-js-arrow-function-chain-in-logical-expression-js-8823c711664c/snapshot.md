## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] .[11,12] name[12,13] ??[14,16] ([17,18] ([21,22] name[27,28] =[29,30] string[31,91|32,90]="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" ,[91,92] name[97,98] =[99,100] string[101,161|102,160]="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" )[164,165] =>[166,168] ([171,172] name[172,173] )[173,174] =>[175,177] num[182,183] )[184,185] ;[185,186] end=187
```

## parses: tree

```
Program[0,187] sourceType="module"
  body: VariableDeclaration[0,186] kind="const"
    declarations: VariableDeclarator[6,185]
      id: Identifier[6,7] name="x"
      init: LogicalExpression[10,185] operator="??"
        left: MemberExpression[10,13]
          object: Identifier[10,11] name="a"
          property: Identifier[12,13] name="b"
        right: ArrowFunctionExpression[21,183] expression
          params[0]: AssignmentPattern[27,91]
            left: Identifier[27,28] name="c"
            right: Literal[31,91] value="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" raw="\"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef\""
          params[1]: AssignmentPattern[97,161]
            left: Identifier[97,98] name="d"
            right: Literal[101,161] value="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef" raw="\"abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef\""
          body: ArrowFunctionExpression[171,183] expression
            params: Identifier[172,173] name="e"
            body: Literal[182,183] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
const x =
  a.b ??
  (
    (
      c = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",
      d = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef"
    ) => (e) => 0
  );
```

## prints {"mode":"minify"}: code

```
const x=a.b??((c="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",d="abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef")=>e=>0);
```

## prints {"mode":"copy"}: code

```
const x = a.b ?? (
  (
    c = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef",
    d = "abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdef"
  ) =>
  (e) =>
    0
);

```
