## blanks: code

```
function identity   (value   )    {
	return value;
}
function constrained                                               (obj   , key   )       {
	return obj[key];
}
function constParameter                                    (items   )    {
	return items;
}
class Box           {
	value   (mapper                 )    {
		return mapper(this.held);
	}
}
const anonymous = function    (x   ) {
	return x;
};

```

## tokenizes: tokens

```
function[0,8] name[9,17] ([20,21] name[21,26] )[29,30] {[34,35] return[37,43] name[44,49] ;[49,50] }[51,52] function[53,61] name[62,73] ([120,121] name[121,124] ,[127,128] name[129,132] )[135,136] {[143,144] return[146,152] name[153,156] [[156,157] name[157,160] ][160,161] ;[161,162] }[163,164] function[165,173] name[174,188] ([224,225] name[225,230] )[233,234] {[238,239] return[241,247] name[248,253] ;[253,254] }[255,256] class[257,262] name[263,266] {[277,278] name[280,285] ([288,289] name[289,295] )[312,313] {[317,318] return[321,327] name[328,334] ([334,335] this[335,339] .[339,340] name[340,344] )[344,345] ;[345,346] }[348,349] }[350,351] const[352,357] name[358,367] =[368,369] function[370,378] ([382,383] name[383,384] )[387,388] {[389,390] return[392,398] name[399,400] ;[400,401] }[402,403] ;[403,404] end=405
```

## parses: tree

```
Program[0,405] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,17] name="identity"
    params: Identifier[21,26] name="value"
    body: BlockStatement[34,52]
      body: ReturnStatement[37,50]
        argument: Identifier[44,49] name="value"
  body[1]: FunctionDeclaration[53,164]
    id: Identifier[62,73] name="constrained"
    params[0]: Identifier[121,124] name="obj"
    params[1]: Identifier[129,132] name="key"
    body: BlockStatement[143,164]
      body: ReturnStatement[146,162]
        argument: MemberExpression[153,161] computed
          object: Identifier[153,156] name="obj"
          property: Identifier[157,160] name="key"
  body[2]: FunctionDeclaration[165,256]
    id: Identifier[174,188] name="constParameter"
    params: Identifier[225,230] name="items"
    body: BlockStatement[238,256]
      body: ReturnStatement[241,254]
        argument: Identifier[248,253] name="items"
  body[3]: ClassDeclaration[257,351]
    id: Identifier[263,266] name="Box"
    body: ClassBody[277,351]
      body: MethodDefinition[280,349] kind="method"
        key: Identifier[280,285] name="value"
        value: FunctionExpression[288,349]
          params: Identifier[289,295] name="mapper"
          body: BlockStatement[317,349]
            body: ReturnStatement[321,346]
              argument: CallExpression[328,345]
                callee: Identifier[328,334] name="mapper"
                arguments: MemberExpression[335,344]
                  object: ThisExpression[335,339]
                  property: Identifier[340,344] name="held"
  body[4]: VariableDeclaration[352,404] kind="const"
    declarations: VariableDeclarator[358,403]
      id: Identifier[358,367] name="anonymous"
      init: FunctionExpression[370,403]
        params: Identifier[383,384] name="x"
        body: BlockStatement[389,403]
          body: ReturnStatement[392,401]
            argument: Identifier[399,400] name="x"
```

## prints {"mode":"beautify"}: code

```
function identity(value) {
  return value;
}
function constrained(obj, key) {
  return obj[key];
}
function constParameter(items) {
  return items;
}
class Box {
  value(mapper) {
    return mapper(this.held);
  }
}
const anonymous = function (x) {
  return x;
};
```

## prints {"mode":"minify"}: code

```
function identity(value){return value}function constrained(obj,key){return obj[key]}function constParameter(items){return items}class Box{value(mapper){return mapper(this.held)}}const anonymous=function(x){return x};
```

## prints {"mode":"copy"}: code

```
function identity   (value   )    {
	return value;
}
function constrained                                               (obj   , key   )       {
	return obj[key];
}
function constParameter                                    (items   )    {
	return items;
}
class Box           {
	value   (mapper                 )    {
		return mapper(this.held);
	}
}
const anonymous = function    (x   ) {
	return x;
};

```
