## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] )[18,19] {[19,20] var[20,23] name[24,25] ;[25,26] name[26,27] =[27,28] name[28,29] =[29,30] ([30,31] num[31,32] ,[32,33] num[33,34] )[34,35] ;[35,36] return[36,42] name[43,44] }[44,45] var[45,48] name[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: ExportNamedDeclaration[0,45]
    declaration: FunctionDeclaration[7,45]
      id: Identifier[16,17] name="r"
      body: BlockStatement[19,45]
        body[0]: VariableDeclaration[20,26] kind="var"
          declarations: VariableDeclarator[24,25]
            id: Identifier[24,25] name="i"
        body[1]: ExpressionStatement[26,36]
          expression: AssignmentExpression[26,35] operator="="
            left: Identifier[26,27] name="o"
            right: AssignmentExpression[28,35] operator="="
              left: Identifier[28,29] name="i"
              right: SequenceExpression[31,34]
                expressions[0]: Literal[31,32] value=1 raw="1"
                expressions[1]: Literal[33,34] value=2 raw="2"
        body[2]: ReturnStatement[36,44]
          argument: Identifier[43,44] name="o"
  body[1]: VariableDeclaration[45,51] kind="var"
    declarations: VariableDeclarator[49,50]
      id: Identifier[49,50] name="o"
```

## prints {"mode":"beautify"}: code

```
export function r() {
  var i;
  o = i = (1, 2);
  return o;
}
var o;
```

## prints {"mode":"minify"}: code

```
export function r(){var i;o=i=(1,2);return o}var o;
```

## prints {"mode":"copy"}: code

```
export function r(){var i;o=i=(1,2);return o}var o;
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function r(){return 2}
```
