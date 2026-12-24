## tokenizes: tokens

```
name[0,1] .[1,2] name[2,13] =[14,15] function[16,24] ([25,26] name[26,31] ,[31,32] name[33,36] ,[36,37] name[38,46] ,[46,47] name[48,55] )[55,56] {[57,58] name[63,71] =[72,73] name[74,82] ==/!=/===/!==[83,85] null[86,90] ?[91,92] name[93,94] .[94,95] name[95,103] :[104,105] name[106,120] ([120,121] name[121,129] )[129,130] ;[130,131] var[136,139] name[140,145] =[146,147] name[148,156] .[156,157] name[157,161] ([161,162] name[162,169] ,[169,170] name[171,174] )[174,175] ;[175,176] var[181,184] name[185,188] =[189,190] num[191,192] ,[192,193] name[202,206] =[207,208] name[209,214] .[214,215] name[215,221] ;[221,222] while[227,232] ([233,234] name[234,237] </>/<=/>=[238,239] name[240,244] )[244,245] {[246,247] var[256,259] name[260,263] =[264,265] ([266,267] name[267,270] +/-[271,272] name[273,277] )[277,278] <</>>/>>>[279,282] num[283,284] ;[284,285] name[294,302] .[302,303] name[303,307] ([307,308] name[308,315] ,[315,316] name[317,322] [[322,323] name[323,326] ][326,327] )[327,328] </>/<=/>=[329,330] name[331,336] ?[349,350] ([351,352] name[352,355] =[356,357] name[358,361] +/-[362,363] num[364,365] )[365,366] :[379,380] ([381,382] name[382,386] =[387,388] name[389,392] )[392,393] ;[393,394] }[399,400] return[405,411] name[412,415] ;[415,416] }[417,418] ;[418,419] end=420
```

## parses: tree

```
Program[0,420] sourceType="module"
  body: ExpressionStatement[0,419]
    expression: AssignmentExpression[0,418] operator="="
      left: MemberExpression[0,13]
        object: Identifier[0,1] name="_"
        property: Identifier[2,13] name="sortedIndex"
      right: FunctionExpression[16,418]
        params[0]: Identifier[26,31] name="array"
        params[1]: Identifier[33,36] name="obj"
        params[2]: Identifier[38,46] name="iterator"
        params[3]: Identifier[48,55] name="context"
        body: BlockStatement[57,418]
          body[0]: ExpressionStatement[63,131]
            expression: AssignmentExpression[63,130] operator="="
              left: Identifier[63,71] name="iterator"
              right: ConditionalExpression[74,130]
                test: BinaryExpression[74,90] operator="=="
                  left: Identifier[74,82] name="iterator"
                  right: Literal[86,90] raw="null"
                consequent: MemberExpression[93,103]
                  object: Identifier[93,94] name="_"
                  property: Identifier[95,103] name="identity"
                alternate: CallExpression[106,130]
                  callee: Identifier[106,120] name="lookupIterator"
                  arguments: Identifier[121,129] name="iterator"
          body[1]: VariableDeclaration[136,176] kind="var"
            declarations: VariableDeclarator[140,175]
              id: Identifier[140,145] name="value"
              init: CallExpression[148,175]
                callee: MemberExpression[148,161]
                  object: Identifier[148,156] name="iterator"
                  property: Identifier[157,161] name="call"
                arguments[0]: Identifier[162,169] name="context"
                arguments[1]: Identifier[171,174] name="obj"
          body[2]: VariableDeclaration[181,222] kind="var"
            declarations[0]: VariableDeclarator[185,192]
              id: Identifier[185,188] name="low"
              init: Literal[191,192] value=0 raw="0"
            declarations[1]: VariableDeclarator[202,221]
              id: Identifier[202,206] name="high"
              init: MemberExpression[209,221]
                object: Identifier[209,214] name="array"
                property: Identifier[215,221] name="length"
          body[3]: WhileStatement[227,400]
            test: BinaryExpression[234,244] operator="<"
              left: Identifier[234,237] name="low"
              right: Identifier[240,244] name="high"
            body: BlockStatement[246,400]
              body[0]: VariableDeclaration[256,285] kind="var"
                declarations: VariableDeclarator[260,284]
                  id: Identifier[260,263] name="mid"
                  init: BinaryExpression[266,284] operator=">>>"
                    left: BinaryExpression[267,277] operator="+"
                      left: Identifier[267,270] name="low"
                      right: Identifier[273,277] name="high"
                    right: Literal[283,284] value=1 raw="1"
              body[1]: ExpressionStatement[294,394]
                expression: ConditionalExpression[294,393]
                  test: BinaryExpression[294,336] operator="<"
                    left: CallExpression[294,328]
                      callee: MemberExpression[294,307]
                        object: Identifier[294,302] name="iterator"
                        property: Identifier[303,307] name="call"
                      arguments[0]: Identifier[308,315] name="context"
                      arguments[1]: MemberExpression[317,327] computed
                        object: Identifier[317,322] name="array"
                        property: Identifier[323,326] name="mid"
                    right: Identifier[331,336] name="value"
                  consequent: AssignmentExpression[352,365] operator="="
                    left: Identifier[352,355] name="low"
                    right: BinaryExpression[358,365] operator="+"
                      left: Identifier[358,361] name="mid"
                      right: Literal[364,365] value=1 raw="1"
                  alternate: AssignmentExpression[382,392] operator="="
                    left: Identifier[382,386] name="high"
                    right: Identifier[389,392] name="mid"
          body[4]: ReturnStatement[405,416]
            argument: Identifier[412,415] name="low"
```

## prints {"mode":"beautify"}: code

```
_.sortedIndex = function (array, obj, iterator, context) {
  iterator = iterator == null ? _.identity : lookupIterator(iterator);
  var value = iterator.call(context, obj);
  var low = 0, high = array.length;
  while (low < high) {
    var mid = low + high >>> 1;
    iterator.call(context, array[mid]) < value ? low = mid + 1 : high = mid;
  }
  return low;
};
```

## prints {"mode":"minify"}: code

```
_.sortedIndex=function(array,obj,iterator,context){iterator=iterator==null?_.identity:lookupIterator(iterator);var value=iterator.call(context,obj);var low=0,high=array.length;while(low<high){var mid=low+high>>>1;iterator.call(context,array[mid])<value?low=mid+1:high=mid}return low};
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify","sourceType":"script"}: code

```
_.sortedIndex=function(l,r,t,e){t=t==null?_.identity:lookupIterator(t);for(var n=t.call(e,r),a=0,o=l.length;a<o;){var i=a+o>>>1;t.call(e,l[i])<n?a=i+1:o=i}return a};
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"module":false}: code

```
_.sortedIndex=function(array,obj,iterator,context){iterator=iterator==null?_.identity:lookupIterator(iterator);for(var value=iterator.call(context,obj),low=0,high=array.length;low<high;){var mid=low+high>>>1;iterator.call(context,array[mid])<value?low=mid+1:high=mid}return low};
```

## prints {"mode":"minify","compress":{"collapse_vars":false},"mangle":true,"module":false}: code

```
_.sortedIndex=function(r,t,o,a){o=o==null?_.identity:lookupIterator(o);for(var e=o.call(a,t),i=0,l=r.length;i<l;){var h=i+l>>>1;o.call(a,r[h])<e?i=h+1:l=h}return i};
```

## prints {"mode":"minify","compress":{"loops":false},"mangle":true,"module":false}: code

```
_.sortedIndex=function(r,t,o,a){o=o==null?_.identity:lookupIterator(o);for(var e=o.call(a,t),i=0,l=r.length;i<l;){var h=i+l>>>1;o.call(a,r[h])<e?i=h+1:l=h}return i};
```

## prints {"mode":"minify","compress":{"joinVars":false},"mangle":true,"module":false}: code

```
_.sortedIndex=function(r,t,o,a){o=o==null?_.identity:lookupIterator(o);var e=o.call(a,t);var i=0,l=r.length;for(;i<l;){var h=i+l>>>1;o.call(a,r[h])<e?i=h+1:l=h}return i};
```

## prints {"mode":"copy"}: code

```
_.sortedIndex = function (array, obj, iterator, context) {
    iterator = iterator == null ? _.identity : lookupIterator(iterator);
    var value = iterator.call(context, obj);
    var low = 0,
        high = array.length;
    while (low < high) {
        var mid = (low + high) >>> 1;
        iterator.call(context, array[mid]) < value
            ? (low = mid + 1)
            : (high = mid);
    }
    return low;
};

```
