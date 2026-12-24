## tokenizes: tokens

```
{[0,1] function[3,11] name[12,15] ([15,16] )[16,17] {[18,19] }[19,20] }[21,22] {[23,24] function[26,34] name[35,38] ([38,39] )[39,40] {[41,42] }[42,43] }[44,45] {[46,47] function[49,57] name[58,63] ([63,64] )[64,65] {[66,67] }[67,68] }[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: BlockStatement[0,22]
    body: FunctionDeclaration[3,20]
      id: Identifier[12,15] name="one"
      body: BlockStatement[18,20]
  body[1]: BlockStatement[23,45]
    body: FunctionDeclaration[26,43]
      id: Identifier[35,38] name="two"
      body: BlockStatement[41,43]
  body[2]: BlockStatement[46,70]
    body: FunctionDeclaration[49,68]
      id: Identifier[58,63] name="three"
      body: BlockStatement[66,68]
```

## prints {"mode":"beautify"}: code

```
{
  function one() {}
}
{
  function two() {}
}
{
  function three() {}
}
```

## prints {"mode":"minify"}: code

```
{function one(){}}{function two(){}}{function three(){}}
```

## prints {"mode":"copy"}: code

```
{
	function one() {}
}
{
	function two() {}
}
{
	function three() {}
}

```
