## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,20] ,[20,21] name[22,30] ,[30,31] name[32,39] )[39,40] {[41,42] var[47,50] name[51,54] ;[54,55] if[60,62] ([63,64] name[64,67] )[67,68] {[69,70] if[79,81] ([82,83] name[83,93] ([93,94] name[94,97] )[97,98] )[98,99] {[100,101] for[114,117] ([118,119] name[119,122] in[123,125] name[126,129] )[129,130] {[131,132] if[149,151] ([152,153] name[174,177] ==/!=/===/!==[178,180] string[181,192|182,191]="prototype" &&[193,195] name[216,219] ==/!=/===/!==[220,222] string[223,231|224,230]="length" &&[232,234] name[255,258] ==/!=/===/!==[259,261] string[262,268|263,267]="name" &&[269,271] name[292,295] .[295,296] name[296,310] ([310,311] name[311,314] )[314,315] )[332,333] {[334,335] name[356,364] .[364,365] name[365,369] ([369,370] name[370,377] ,[377,378] name[379,382] [[382,383] name[383,386] ][386,387] ,[387,388] name[389,392] )[392,393] ;[393,394] }[411,412] }[425,426] }[435,436] else[437,441] if[442,444] ([445,446] name[446,449] .[449,450] name[450,457] &&[458,460] name[461,464] .[464,465] name[465,472] ==/!=/===/!==[473,476] name[477,484] )[484,485] {[486,487] name[500,503] .[503,504] name[504,511] ([511,512] name[512,520] ,[520,521] name[522,529] )[529,530] ;[530,531] }[540,541] else[542,546] if[547,549] ([550,551] name[551,562] ([562,563] name[563,566] )[566,567] )[567,568] {[569,570] for[583,586] ([587,588] name[588,591] =[592,593] num[594,595] ;[595,596] name[597,600] </>/<=/>=[601,602] name[603,606] .[606,607] name[607,613] ;[613,614] name[615,618] ++/--[618,620] )[620,621] name[638,646] .[646,647] name[647,651] ([651,652] name[652,659] ,[659,660] name[661,664] [[664,665] name[665,668] ][668,669] ,[669,670] name[671,674] )[674,675] ;[675,676] }[685,686] else[687,691] {[692,693] for[706,709] ([710,711] name[711,714] in[715,717] name[718,721] )[721,722] {[723,724] if[741,743] ([744,745] name[745,748] .[748,749] name[749,763] ([763,764] name[764,767] )[767,768] )[768,769] {[770,771] name[792,800] .[800,801] name[801,805] ([805,806] name[806,813] ,[813,814] name[815,818] [[818,819] name[819,822] ][822,823] ,[823,824] name[825,828] )[828,829] ;[829,830] }[847,848] }[861,862] }[871,872] }[877,878] return[883,889] name[890,893] ;[893,894] }[895,896] end=897
```

## parses: tree

```
Program[0,897] sourceType="module"
  body: FunctionDeclaration[0,896]
    id: Identifier[9,16] name="forEach"
    params[0]: Identifier[17,20] name="obj"
    params[1]: Identifier[22,30] name="iterator"
    params[2]: Identifier[32,39] name="context"
    body: BlockStatement[41,896]
      body[0]: VariableDeclaration[47,55] kind="var"
        declarations: VariableDeclarator[51,54]
          id: Identifier[51,54] name="key"
      body[1]: IfStatement[60,878]
        test: Identifier[64,67] name="obj"
        consequent: BlockStatement[69,878]
          body: IfStatement[79,872]
            test: CallExpression[83,98]
              callee: Identifier[83,93] name="isFunction"
              arguments: Identifier[94,97] name="obj"
            consequent: BlockStatement[100,436]
              body: ForInStatement[114,426]
                left: Identifier[119,122] name="key"
                right: Identifier[126,129] name="obj"
                body: BlockStatement[131,426]
                  body: IfStatement[149,412]
                    test: LogicalExpression[174,315] operator="&&"
                      left: LogicalExpression[174,268] operator="&&"
                        left: LogicalExpression[174,231] operator="&&"
                          left: BinaryExpression[174,192] operator="!="
                            left: Identifier[174,177] name="key"
                            right: Literal[181,192] value="prototype" raw="\"prototype\""
                          right: BinaryExpression[216,231] operator="!="
                            left: Identifier[216,219] name="key"
                            right: Literal[223,231] value="length" raw="\"length\""
                        right: BinaryExpression[255,268] operator="!="
                          left: Identifier[255,258] name="key"
                          right: Literal[262,268] value="name" raw="\"name\""
                      right: CallExpression[292,315]
                        callee: MemberExpression[292,310]
                          object: Identifier[292,295] name="obj"
                          property: Identifier[296,310] name="hasOwnProperty"
                        arguments: Identifier[311,314] name="key"
                    consequent: BlockStatement[334,412]
                      body: ExpressionStatement[356,394]
                        expression: CallExpression[356,393]
                          callee: MemberExpression[356,369]
                            object: Identifier[356,364] name="iterator"
                            property: Identifier[365,369] name="call"
                          arguments[0]: Identifier[370,377] name="context"
                          arguments[1]: MemberExpression[379,387] computed
                            object: Identifier[379,382] name="obj"
                            property: Identifier[383,386] name="key"
                          arguments[2]: Identifier[389,392] name="key"
            alternate: IfStatement[442,872]
              test: LogicalExpression[446,484] operator="&&"
                left: MemberExpression[446,457]
                  object: Identifier[446,449] name="obj"
                  property: Identifier[450,457] name="forEach"
                right: BinaryExpression[461,484] operator="!=="
                  left: MemberExpression[461,472]
                    object: Identifier[461,464] name="obj"
                    property: Identifier[465,472] name="forEach"
                  right: Identifier[477,484] name="forEach"
              consequent: BlockStatement[486,541]
                body: ExpressionStatement[500,531]
                  expression: CallExpression[500,530]
                    callee: MemberExpression[500,511]
                      object: Identifier[500,503] name="obj"
                      property: Identifier[504,511] name="forEach"
                    arguments[0]: Identifier[512,520] name="iterator"
                    arguments[1]: Identifier[522,529] name="context"
              alternate: IfStatement[547,872]
                test: CallExpression[551,567]
                  callee: Identifier[551,562] name="isArrayLike"
                  arguments: Identifier[563,566] name="obj"
                consequent: BlockStatement[569,686]
                  body: ForStatement[583,676]
                    init: AssignmentExpression[588,595] operator="="
                      left: Identifier[588,591] name="key"
                      right: Literal[594,595] value=0 raw="0"
                    test: BinaryExpression[597,613] operator="<"
                      left: Identifier[597,600] name="key"
                      right: MemberExpression[603,613]
                        object: Identifier[603,606] name="obj"
                        property: Identifier[607,613] name="length"
                    update: UpdateExpression[615,620] operator="++"
                      argument: Identifier[615,618] name="key"
                    body: ExpressionStatement[638,676]
                      expression: CallExpression[638,675]
                        callee: MemberExpression[638,651]
                          object: Identifier[638,646] name="iterator"
                          property: Identifier[647,651] name="call"
                        arguments[0]: Identifier[652,659] name="context"
                        arguments[1]: MemberExpression[661,669] computed
                          object: Identifier[661,664] name="obj"
                          property: Identifier[665,668] name="key"
                        arguments[2]: Identifier[671,674] name="key"
                alternate: BlockStatement[692,872]
                  body: ForInStatement[706,862]
                    left: Identifier[711,714] name="key"
                    right: Identifier[718,721] name="obj"
                    body: BlockStatement[723,862]
                      body: IfStatement[741,848]
                        test: CallExpression[745,768]
                          callee: MemberExpression[745,763]
                            object: Identifier[745,748] name="obj"
                            property: Identifier[749,763] name="hasOwnProperty"
                          arguments: Identifier[764,767] name="key"
                        consequent: BlockStatement[770,848]
                          body: ExpressionStatement[792,830]
                            expression: CallExpression[792,829]
                              callee: MemberExpression[792,805]
                                object: Identifier[792,800] name="iterator"
                                property: Identifier[801,805] name="call"
                              arguments[0]: Identifier[806,813] name="context"
                              arguments[1]: MemberExpression[815,823] computed
                                object: Identifier[815,818] name="obj"
                                property: Identifier[819,822] name="key"
                              arguments[2]: Identifier[825,828] name="key"
      body[2]: ReturnStatement[883,894]
        argument: Identifier[890,893] name="obj"
```

## prints {"mode":"beautify"}: code

```
function forEach(obj, iterator, context) {
  var key;
  if (obj) {
    if (isFunction(obj)) {
      for (key in obj) {
        if (
          key != "prototype" && key != "length" && key != "name" &&
            obj.hasOwnProperty(key)
        ) {
          iterator.call(context, obj[key], key);
        }
      }
    } else if (obj.forEach && obj.forEach !== forEach) {
      obj.forEach(iterator, context);
    } else if (isArrayLike(obj)) {
      for (key = 0; key < obj.length; key++) iterator.call(
        context,
        obj[key],
        key
      );
    } else {
      for (key in obj) {
        if (obj.hasOwnProperty(key)) {
          iterator.call(context, obj[key], key);
        }
      }
    }
  }
  return obj;
}
```

## prints {"mode":"minify"}: code

```
function forEach(obj,iterator,context){var key;if(obj){if(isFunction(obj)){for(key in obj){if(key!="prototype"&&key!="length"&&key!="name"&&obj.hasOwnProperty(key)){iterator.call(context,obj[key],key)}}}else if(obj.forEach&&obj.forEach!==forEach){obj.forEach(iterator,context)}else if(isArrayLike(obj)){for(key=0;key<obj.length;key++)iterator.call(context,obj[key],key)}else{for(key in obj){if(obj.hasOwnProperty(key)){iterator.call(context,obj[key],key)}}}}return obj}
```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false}: code

```
function forEach(obj,iterator,context){var key;if(obj)if(isFunction(obj))for(key in obj)"prototype"!=key&&"length"!=key&&"name"!=key&&obj.hasOwnProperty(key)&&iterator.call(context,obj[key],key);else if(obj.forEach&&obj.forEach!==forEach)obj.forEach(iterator,context);else if(isArrayLike(obj))for(key=0;key<obj.length;key++)iterator.call(context,obj[key],key);else for(key in obj)obj.hasOwnProperty(key)&&iterator.call(context,obj[key],key);return obj}
```

## prints {"mode":"minify","compress":{"comparisons":false},"mangle":false}: code

```
function forEach(obj,iterator,context){var key;if(obj)if(isFunction(obj))for(key in obj)key!="prototype"&&key!="length"&&key!="name"&&obj.hasOwnProperty(key)&&iterator.call(context,obj[key],key);else if(obj.forEach&&obj.forEach!==forEach)obj.forEach(iterator,context);else if(isArrayLike(obj))for(key=0;key<obj.length;key++)iterator.call(context,obj[key],key);else for(key in obj)obj.hasOwnProperty(key)&&iterator.call(context,obj[key],key);return obj}
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
function forEach(obj,iterator,context){var key;if(obj)if(isFunction(obj))for(key in obj)key!="prototype"&&key!="length"&&key!="name"&&obj.hasOwnProperty(key)&&iterator.call(context,obj[key],key);else if(obj.forEach&&obj.forEach!==forEach)obj.forEach(iterator,context);else if(isArrayLike(obj))for(key=0;key<obj.length;key++)iterator.call(context,obj[key],key);else for(key in obj)obj.hasOwnProperty(key)&&iterator.call(context,obj[key],key);return obj}
```

## prints {"mode":"copy"}: code

```
function forEach(obj, iterator, context) {
    var key;
    if (obj) {
        if (isFunction(obj)) {
            for (key in obj) {
                if (
                    key != "prototype" &&
                    key != "length" &&
                    key != "name" &&
                    obj.hasOwnProperty(key)
                ) {
                    iterator.call(context, obj[key], key);
                }
            }
        } else if (obj.forEach && obj.forEach !== forEach) {
            obj.forEach(iterator, context);
        } else if (isArrayLike(obj)) {
            for (key = 0; key < obj.length; key++)
                iterator.call(context, obj[key], key);
        } else {
            for (key in obj) {
                if (obj.hasOwnProperty(key)) {
                    iterator.call(context, obj[key], key);
                }
            }
        }
    }
    return obj;
}

```
