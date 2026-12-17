## tokenizes: tokens

```
const[0,5] name[6,17] =[18,19] [[20,21] string[24,29|25,28]="One" ,[29,30] comment[31,37|33,37|31,33]// comment[41,47|43,47|41,43]// string[50,55|51,54]="Two" comment[56,64|58,64|56,58]// comment[67,74|69,74|67,69]// ][75,76] const[78,83] name[84,102] =[103,104] [[105,106] string[109,114|110,113]="One" ,[114,115] comment[116,122|118,122|116,118]// comment[126,132|128,132|126,128]// string[135,140|136,139]="Two" ,[140,141] comment[142,150|144,150|142,144]// comment[153,160|155,160|153,155]// ][161,162] const[164,169] name[170,188] =[189,190] [[191,192] string[195,200|196,199]="One" ,[200,201] comment[202,208|204,208|202,204]// comment[212,218|214,218|212,214]// ][219,220] comment[221,229|223,229|221,223]// end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: VariableDeclaration[0,76] kind="const"
    declarations: VariableDeclarator[6,76]
      id: Identifier[6,17] name="nonTrailing"
      init: ArrayExpression[20,76]
        elements[0]: Literal[24,29] value="One" raw="\"One\""
        elements[1]: Literal[50,55] value="Two" raw="\"Two\""
  body[1]: VariableDeclaration[78,162] kind="const"
    declarations: VariableDeclarator[84,162]
      id: Identifier[84,102] name="trailingAfterComma"
      init: ArrayExpression[105,162]
        elements[0]: Literal[109,114] value="One" raw="\"One\""
        elements[1]: Literal[135,140] value="Two" raw="\"Two\""
  body[2]: VariableDeclaration[164,220] kind="const"
    declarations: VariableDeclarator[170,220]
      id: Identifier[170,188] name="trailingAfterArray"
      init: ArrayExpression[191,220]
        elements: Literal[195,200] value="One" raw="\"One\""
```

## prints {"mode":"beautify"}: code

```
const nonTrailing = ["One", "Two"];

const trailingAfterComma = ["One", "Two"];

const trailingAfterArray = ["One"];
```

## prints {"mode":"minify"}: code

```
const nonTrailing=["One","Two"];const trailingAfterComma=["One","Two"];const trailingAfterArray=["One"];
```

## prints {"mode":"copy"}: code

```
const nonTrailing = [
  "One", // One
   // Two
  "Two" // Three
  // Four
]

const trailingAfterComma = [
  "One", // One
   // Two
  "Two", // Three
  // Four
]

const trailingAfterArray = [
  "One", // One
   // Two
] // Three

```
