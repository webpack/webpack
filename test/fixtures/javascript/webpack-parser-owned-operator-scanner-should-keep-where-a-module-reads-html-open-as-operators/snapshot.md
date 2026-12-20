## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] export[11,17] const[18,23] name[24,25] =[26,27] num[28,29] </>/<=/>=[30,31] !/~[31,32] ++/--[32,34] name[34,35] ,[35,36] name[37,38] =[39,40] [[41,42] num[42,43] </>/<=/>=[43,44] !/~[44,45] ++/--[45,47] name[47,48] ][48,49] ;[49,50] const[51,56] name[57,58] =[59,60] string[61,67|62,66]="<!--" ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Literal[8,9] value=2 raw="2"
  body[1]: ExportNamedDeclaration[11,50]
    declaration: VariableDeclaration[18,50] kind="const"
      declarations[0]: VariableDeclarator[24,35]
        id: Identifier[24,25] name="x"
        init: BinaryExpression[28,35] operator="<"
          left: Literal[28,29] value=1 raw="1"
          right: UnaryExpression[31,35] prefix operator="!"
            argument: UpdateExpression[32,35] prefix operator="--"
              argument: Identifier[34,35] name="b"
      declarations[1]: VariableDeclarator[37,49]
        id: Identifier[37,38] name="y"
        init: ArrayExpression[41,49]
          elements: BinaryExpression[42,48] operator="<"
            left: Literal[42,43] value=1 raw="1"
            right: UnaryExpression[44,48] prefix operator="!"
              argument: UpdateExpression[45,48] prefix operator="--"
                argument: Identifier[47,48] name="b"
  body[2]: VariableDeclaration[51,68] kind="const"
    declarations: VariableDeclarator[57,67]
      id: Identifier[57,58] name="s"
      init: Literal[61,67] value="<!--" raw="\"<!--\""
```

## prints {"mode":"beautify"}: code

```
let b = 2;
export const x = 1 < !--b, y = [1 < !--b];
const s = "\x3c!--";
```

## prints {"mode":"minify"}: code

```
let b=2;export const x=1< !--b,y=[1< !--b];const s="\x3c!--";
```

## prints {"mode":"copy"}: code

```
let b = 2;
export const x = 1 <!--b, y = [1<!--b];
const s = "<!--";

```
