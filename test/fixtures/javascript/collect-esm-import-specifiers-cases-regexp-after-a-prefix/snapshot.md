## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] +/-[10,11] +/-[12,13] regexp[13,16|14,15]=/"/ .[16,17] name[17,23] .[23,24] name[24,30] ;[30,31] import[32,38] string[39,44|40,43]="./a" ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: VariableDeclaration[0,31] kind="let"
    declarations: VariableDeclarator[4,30]
      id: Identifier[4,5] name="a"
      init: BinaryExpression[8,30] operator="+"
        left: Literal[8,9] value=1 raw="1"
        right: UnaryExpression[12,30] prefix operator="+"
          argument: MemberExpression[13,30]
            object: MemberExpression[13,23]
              object: Literal[13,16] raw="/\"/"
              property: Identifier[17,23] name="source"
            property: Identifier[24,30] name="length"
  body[1]: ImportDeclaration[32,45]
    source: Literal[39,44] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
let a = 1 + +/"/.source.length;
import "./a";
```

## prints {"mode":"minify"}: code

```
let a=1+ +/"/.source.length;import"./a";
```

## prints {"mode":"copy"}: code

```
let a = 1 + +/"/.source.length; import "./a";
```
